'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Heart, Users, Target } from 'lucide-react'
import AnimatedCard from './animated-card'

export default function AboutSection() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We lead with empathy and understanding for every person we serve.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in the power of community working together toward change.',
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'We measure success by the real, lasting change we create.',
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

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Mission</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            For over a decade, we&apos;ve been committed to creating sustainable solutions that lift communities out of poverty and into prosperity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="relative h-96 rounded-lg overflow-hidden"
          >
            <Image
              src="/images/about-bg.jpg"
              alt="Our team"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <motion.h3 variants={item} className="text-3xl font-bold text-foreground mb-4">
              Transforming Lives Through Action
            </motion.h3>
            <motion.p variants={item} className="text-muted-foreground mb-4">
              Our organization was founded on a simple belief: that every person deserves the opportunity to reach their full potential. Through innovative programs and dedicated partnerships, we&apos;ve helped over 50,000 individuals transform their lives.
            </motion.p>
            <motion.p variants={item} className="text-muted-foreground mb-6">
              We focus on sustainable change, working directly with communities to identify needs and implement solutions that create lasting impact. Our approach combines immediate relief with long-term capacity building.
            </motion.p>

            {/* Stats */}
            <motion.div variants={container} className="grid grid-cols-2 gap-4">
              {[
                { number: '15+', label: 'Years Active' },
                { number: '$50M', label: 'Funds Distributed' },
              ].map((stat, i) => (
                <motion.div key={i} variants={item} className="text-center">
                  <div className="text-3xl font-bold text-primary">{stat.number}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {values.map((value, i) => {
            const Icon = value.icon
            return (
              <AnimatedCard key={i} delay={i * 0.2}>
                <div className="p-8">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </AnimatedCard>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
