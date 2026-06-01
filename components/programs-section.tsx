// 'use client'

// import { motion } from 'framer-motion'
// import Image from 'next/image'
// import { BookOpen, Briefcase, Home } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import AnimatedCard from './animated-card'

// export default function ProgramsSection() {
//   const programs = [
//     {
//       icon: BookOpen,
//       title: 'Education Initiative',
//       description: 'Providing quality education and skill development to underprivileged children.',
//       image: '/images/program-1.jpg',
//       impact: '15,000+ Students Reached',
//     },
//     {
//       icon: Briefcase,
//       title: 'Livelihood Program',
//       description: 'Job training and employment opportunities for economically disadvantaged adults.',
//       image: '/images/program-1.jpg',
//       impact: '8,500+ Jobs Created',
//     },
//     {
//       icon: Home,
//       title: 'Community Development',
//       description: 'Infrastructure and healthcare improvements for remote and underserved communities.',
//       image: '/images/program-1.jpg',
//       impact: '50+ Villages Impacted',
//     },
//   ]

//   const container = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3,
//       },
//     },
//   }

//   return (
//     <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: false }}
//           className="mb-16 text-center"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
//             Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Programs</span>
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Making real change through targeted, community-focused initiatives that address root causes.
//           </p>
//         </motion.div>

//         {/* Programs Grid */}
//         <motion.div
//           variants={container}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: false }}
//           className="grid grid-cols-1 md:grid-cols-3 gap-8"
//         >
//           {programs.map((program, i) => {
//             const Icon = program.icon
//             return (
//               <AnimatedCard key={i} delay={i * 0.2} className="overflow-hidden flex flex-col">
//                 {/* Image */}
//                 <motion.div
//                   className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10"
//                   whileHover={{ scale: 1.05 }}
//                 >
//                   <Image
//                     src={program.image}
//                     alt={program.title}
//                     fill
//                     className="object-cover"
//                   />
//                 </motion.div>

//                 {/* Content */}
//                 <div className="p-6 flex-1 flex flex-col">
//                   <motion.div
//                     whileHover={{ scale: 1.1, rotate: 5 }}
//                     className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4"
//                   >
//                     <Icon className="w-5 h-5 text-white" />
//                   </motion.div>

//                   <h3 className="text-xl font-bold text-foreground mb-2">{program.title}</h3>
//                   <p className="text-muted-foreground mb-4 flex-1">{program.description}</p>

//                   <div className="border-t border-border pt-4 mb-4">
//                     <p className="text-sm font-semibold text-primary">{program.impact}</p>
//                   </div>

//                   <motion.div
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                   >
//                     <Button
//                       variant="outline"
//                       className="w-full"
//                     >
//                       Learn More
//                     </Button>
//                   </motion.div>
//                 </div>
//               </AnimatedCard>
//             )
//           })}
//         </motion.div>
//       </div>
//     </section>
//   )
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, Briefcase, Building2 } from "lucide-react";

const programs = [
  {
    number: "01",
    icon: BookOpen,
    title: "Education Initiative",
    description:
      "Providing quality education and skill development to underprivileged children across underserved regions.",
    image: "/images/program-1.jpg",
    imageAlt: "Children studying in a classroom",
    impact: "15,000+ Students Reached",
  },
  {
    number: "02",
    icon: Briefcase,
    title: "Livelihood Program",
    description:
      "Job training and employment opportunities for economically disadvantaged adults seeking stable futures.",
    image: "/images/program-1.jpg",
    imageAlt: "Adults in a job training workshop",
    impact: "8,500+ Jobs Created",
  },
  {
    number: "03",
    icon: Building2,
    title: "Community Development",
    description:
      "Infrastructure and healthcare improvements for remote and underserved communities building long-term resilience.",
    image: "/images/program-1.jpg",
    imageAlt: "Community gathering in a village",
    impact: "50+ Villages Impacted",
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Programs
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Making real change through targeted, community-focused initiatives
            that address root causes.
          </p>
        </motion.div>
        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.28 }}
                className="group bg-card border border-border rounded-xl overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden bg-[#EAF3DE] flex-shrink-0">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#17340480]" />
                  {/* Impact badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-[#173404cc] rounded-full px-2.5 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#97C459] flex-shrink-0" />
                    <span className="text-[11px] font-medium text-[#C0DD97] tracking-wide">
                      {program.impact}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF3DE] group-hover:bg-[#C0DD97] transition-colors duration-200 flex items-center justify-center">
                      <Icon className="w-[17px] h-[17px] text-[#3B6D11]" />
                    </div>
                    <span
                      className="text-[2rem] leading-none font-normal text-border group-hover:text-[#639922] transition-colors duration-300 select-none"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                      }}
                      aria-hidden="true"
                    >
                      {program.number}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-semibold text-foreground mb-2 leading-snug"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {program.title}
                  </h3>

                  <p className="text-[12.5px] font-light text-muted-foreground leading-relaxed flex-1 mb-5">
                    {program.description}
                  </p>

                  <div className="h-px bg-border mb-4" />

                  <button className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#3B6D11] bg-transparent border-none cursor-pointer p-0 w-fit group/btn transition-all duration-200 hover:gap-2.5">
                    Learn more
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
