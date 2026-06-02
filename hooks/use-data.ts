'use client'

import { useCallback, useEffect, useState } from 'react'

const SHEET_PUBLISH_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vSxaqZ_m1jN7sOJC2i74ZEgx87zkvpiceMLq8d3kQUgc2bglQX4pAZd8GWsxNsABL5HDhTfujOKQTZN/pubhtml?gid=0&single=true'

export type SheetData = {
  rows: string[][]
  fields: Record<string, string>
  records: Record<string, string>[]
}

function getSheetCsvUrl(publishUrl: string): string {
  const url = new URL(publishUrl)
  url.pathname = url.pathname.replace('/pubhtml', '/pub')
  url.searchParams.set('output', 'csv')
  return url.toString()
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let inQuotes = false

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    const next = text[i + 1]

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"'
        i++
      } else if (char === '"') {
        inQuotes = false
      } else {
        cell += char
      }
      continue
    }

    if (char === '"') {
      inQuotes = true
    } else if (char === ',') {
      row.push(cell)
      cell = ''
    } else if (char === '\r' && next === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
      i++
    } else if (char === '\n' || char === '\r') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else {
      cell += char
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell)
    rows.push(row)
  }

  return rows
    .map((cells) => cells.map((value) => value.trim()))
    .filter((cells) => cells.some((value) => value.length > 0))
}

function rowsToFields(rows: string[][]): Record<string, string> {
  const fields: Record<string, string> = {}

  for (const row of rows) {
    if (row.length >= 2) {
      fields[row[0]] = row[1]
    }
  }

  return fields
}

function rowsToRecords(rows: string[][]): Record<string, string>[] {
  if (rows.length < 2) return []

  const headers = rows[0]
  return rows.slice(1).map((row) => {
    const record: Record<string, string> = {}
    headers.forEach((header, index) => {
      record[header] = row[index] ?? ''
    })
    return record
  })
}

async function fetchSheetData(): Promise<SheetData> {
  const csvUrl = getSheetCsvUrl(SHEET_PUBLISH_URL)
  const response = await fetch(csvUrl)

  if (!response.ok) {
    throw new Error(`Failed to fetch sheet data (${response.status})`)
  }

  const text = await response.text()
  const rows = parseCsv(text)

  return {
    rows,
    fields: rowsToFields(rows),
    records: rowsToRecords(rows),
  }
}

export function useData() {
  const [data, setData] = useState<SheetData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const sheetData = await fetchSheetData()
      setData(sheetData)
    } catch (err) {
      setData(null)
      setError(
        err instanceof Error ? err.message : 'Failed to fetch sheet data',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  return {
    data,
    fields: data?.fields ?? {},
    records: data?.records ?? [],
    rows: data?.rows ?? [],
    loading,
    error,
    refetch,
  }
}
