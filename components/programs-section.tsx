'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { BookOpen, Briefcase, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AnimatedCard from './animated-card'

export default function ProgramsSection() {
  const programs = [
    {
      icon: BookOpen,
      title: 'Education Initiative',
      description: 'Providing quality education and skill development to underprivileged children.',
      image: '/images/program-1.jpg',
      impact: '15,000+ Students Reached',
    },
    {
      icon: Briefcase,
      title: 'Livelihood Program',
      description: 'Job training and employment opportunities for economically disadvantaged adults.',
      image: '/images/program-1.jpg',
      impact: '8,500+ Jobs Created',
    },
    {
      icon: Home,
      title: 'Community Development',
      description: 'Infrastructure and healthcare improvements for remote and underserved communities.',
      image: '/images/program-1.jpg',
      impact: '50+ Villages Impacted',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Programs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Making real change through targeted, community-focused initiatives that address root causes.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {programs.map((program, i) => {
            const Icon = program.icon
            return (
              <AnimatedCard key={i} delay={i * 0.2} className="overflow-hidden flex flex-col">
                {/* Image */}
                <motion.div
                  className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10"
                  whileHover={{ scale: 1.05 }}
                >
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4"
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-foreground mb-2">{program.title}</h3>
                  <p className="text-muted-foreground mb-4 flex-1">{program.description}</p>

                  <div className="border-t border-border pt-4 mb-4">
                    <p className="text-sm font-semibold text-primary">{program.impact}</p>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full"
                    >
                      Learn More
                    </Button>
                  </motion.div>
                </div>
              </AnimatedCard>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
