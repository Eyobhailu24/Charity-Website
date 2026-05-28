'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star } from 'lucide-react'
import AnimatedCard from './animated-card'

export default function StoriesSection() {
  const stories = [
    {
      name: 'Maria Rodriguez',
      title: 'From Struggles to Success',
      image: '/images/story-1.jpg',
      story: 'Through our education program, Maria went from an underprivileged background to becoming a certified teacher, now helping other children in her community.',
      quote: 'This program changed my life and gave me hope for the future.',
    },
    {
      name: 'David Johnson',
      title: 'Breaking the Cycle',
      image: '/images/story-1.jpg',
      story: 'David participated in our livelihood program and started his own small business. He now employs 5 other people from his community.',
      quote: 'I went from having no opportunity to creating opportunities for others.',
    },
    {
      name: 'Amara Chen',
      title: 'Community Champion',
      image: '/images/story-1.jpg',
      story: 'Amara led our community development initiative in her village, bringing clean water and healthcare to over 2,000 people.',
      quote: 'When you believe in people, they believe in themselves.',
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
    <section id="stories" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Impact <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from the people whose lives have been transformed by our programs and community support.
          </p>
        </motion.div>

        {/* Stories Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stories.map((story, i) => (
            <AnimatedCard key={i} delay={i * 0.2} className="overflow-hidden flex flex-col">
              {/* Image */}
              <motion.div
                className="relative h-56 overflow-hidden"
                whileHover={{ scale: 1.05 }}
              >
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: false }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </motion.div>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-foreground mb-1">{story.name}</h3>
                <p className="text-sm text-primary font-semibold mb-3">{story.title}</p>
                <p className="text-muted-foreground text-sm mb-4 flex-1">{story.story}</p>

                <motion.blockquote
                  className="border-l-4 border-primary pl-4 italic text-foreground text-sm"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                >
                  &quot;{story.quote}&quot;
                </motion.blockquote>
              </div>
            </AnimatedCard>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
