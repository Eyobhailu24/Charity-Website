'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Heart, Gift, Users } from 'lucide-react'
import AnimatedCard from './animated-card'

export default function DonateSection() {
  const [amount, setAmount] = useState('50')
  const [isMonthly, setIsMonthly] = useState(false)

  const presetAmounts = [25, 50, 100, 250]
  
  const impact = [
    { amount: '$25', description: 'Feeds a family for a week' },
    { amount: '$50', description: 'Provides school supplies for 5 children' },
    { amount: '$100', description: 'Job training for one person' },
    { amount: '$250', description: 'Clean water for a village' },
  ]

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="donate" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-12 text-center"
        >
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Make a Difference Today</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Your Generosity <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Matters</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every contribution directly impacts someone&apos;s life. Choose how much you&apos;d like to give.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Donation Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedCard className="p-8">
              {/* Toggle */}
              <div className="mb-8">
                <div className="flex gap-2 bg-muted p-1 rounded-lg mb-4">
                  <motion.button
                    onClick={() => setIsMonthly(false)}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
                      !isMonthly
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    One-Time
                  </motion.button>
                  <motion.button
                    onClick={() => setIsMonthly(true)}
                    className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
                      isMonthly
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Monthly
                  </motion.button>
                </div>
              </div>

              {/* Preset Amounts */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Select Amount
                </label>
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-2 gap-3"
                >
                  {presetAmounts.map((preset) => (
                    <motion.button
                      key={preset}
                      variants={item}
                      onClick={() => setAmount(preset.toString())}
                      className={`py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                        amount === preset.toString()
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border text-foreground hover:border-primary'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ${preset}
                    </motion.button>
                  ))}
                </motion.div>
              </div>

              {/* Custom Amount */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Or enter custom amount
                </label>
                <div className="flex gap-2">
                  <span className="text-2xl font-bold text-primary">$</span>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-2xl font-bold h-auto py-2"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* CTA Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold">
                  <Gift className="w-5 h-5 mr-2" />
                  Donate {isMonthly ? 'Monthly' : 'Now'}
                </Button>
              </motion.div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Your donation is secure and goes directly to our programs.
              </p>
            </AnimatedCard>
          </motion.div>

          {/* Impact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground mb-6">Your Impact</h3>
              <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
              >
                {impact.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={item}
                    whileHover={{ x: 10 }}
                    className="p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-border/50"
                  >
                    <p className="text-lg font-bold text-primary">{item.amount}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.4 }}
                className="mt-8 p-6 bg-card border border-border rounded-lg"
              >
                <div className="flex gap-3">
                  <Users className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-2">100% Transparent</p>
                    <p className="text-sm text-muted-foreground">
                      We&apos;re registered as a 501(c)(3) nonprofit. See exactly where your money goes.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
