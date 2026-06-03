'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  BookOpen,
  HeartHandshake,
  HeartPulse,
} from 'lucide-react';

const programs = [
  {
    number: '01',
    icon: HeartHandshake,
    title: 'Reaching Street Kids',
    description:
      'The plight of children living on the streets has always been close to our hearts. We are dedicated to reaching out to these vulnerable youth, offering them not just immediate relief, but a pathway toward stability, safety, and a sense of belonging.',
    image: '/images/program-1.jpg',
    imageAlt: 'Outreach to children living on the streets',
  },
  {
    number: '02',
    icon: BookOpen,
    title: 'Empowering Through Education',
    description:
      'Education is the ultimate equalizer, but many children attending government schools face resource gaps that hold them back. We provide targeted tutoring and academic support to these students, ensuring they have the tools, guidance, and encouragement they need to succeed in their classrooms and beyond.',
    image: '/images/program-1.jpg',
    imageAlt:
      'Students receiving tutoring and academic support',
  },
  {
    number: '03',
    icon: HeartPulse,
    title: 'Specialized Health Support (Type 1 Diabetes)',
    description:
      'As health professionals, we see firsthand the unique challenges faced by children living with chronic conditions. An essential upcoming project for our foundation is the launch of a specialized program dedicated to helping kids manage Type 1 Diabetes. We look forward to leveraging our medical background to provide critical education, resources, and care, ensuring these children can navigate their health safely and live life to the fullest.',
    image: '/images/program-1.jpg',
    imageAlt:
      'Healthcare support for children with Type 1 Diabetes',
    badge: 'Upcoming Initiative',
  },
];

export default function ProgramsSection() {
  return (
    <section
      id="programs"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Programs
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20"
        >
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5 },
                  },
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.28 }}
                className="group bg-card border border-border rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative h-44 overflow-hidden bg-[#EAF3DE] flex-shrink-0">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#17340480]" />
                  {program.badge && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#173404cc] rounded-full px-2.5 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#97C459] flex-shrink-0" />
                      <span className="text-[11px] font-medium text-[#C0DD97] tracking-wide">
                        {program.badge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF3DE] group-hover:bg-[#C0DD97] transition-colors duration-200 flex items-center justify-center">
                      <Icon className="w-[17px] h-[17px] text-[#3B6D11]" />
                    </div>
                    <span
                      className="text-[2rem] leading-none font-normal text-border group-hover:text-[#639922] transition-colors duration-300 select-none"
                      aria-hidden="true"
                    >
                      {program.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-2 leading-snug">
                    {program.title}
                  </h3>

                  <p className="text-[12.5px] font-light text-muted-foreground leading-relaxed flex-1">
                    {program.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
            How We Started{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              (And Where We Are Going)
            </span>
          </h3>

          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Great things often have humble beginnings.
              With nothing but a shared vision and the
              incredible support of a few good-hearted
              people, we started by providing regular,
              nutritious meals to just 20 children.
            </p>
            <p>
              From those first 20 meals, the spark was lit.
              Today, we are currently feeding over 200
              children, and we are on track to expand our
              reach to between 400 and 500 kids next month.
              What began as a small act of kindness has
              grown into a rapidly expanding foundation
              blending vital nutritional support, academic
              mentorship, and a forward-looking healthcare
              vision. We are living proof that when
              compassionate people come together, small
              beginnings can create waves of lasting change.
            </p>
            <p className="text-foreground font-medium text-center pt-4 border-t border-border">
              Thank you for being part of our story.
              Together, we are building a healthier,
              smarter, and more compassionate world for the
              children who need it most.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
