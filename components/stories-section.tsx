"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, X } from "lucide-react";
import AnimatedCard from "./animated-card";
import { useState, useEffect } from "react";

type Story = {
  name: string;
  title: string;
  image: string;
  story: string;
  quote: string;
};

export default function StoriesSection() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  useEffect(() => {
    if (selectedStory) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedStory]);

  const stories: Story[] = [
    {
      name: "Maria Rodriguez",
      title: "From Struggles to Success",
      image: "/images/story-1.jpg",
      story:
        "Growing up in a small rural village in Guatemala, Maria never imagined she would one day stand in front of a classroom as a certified teacher. Her family of seven shared a single-room home with no electricity, and education was a luxury few in her community could afford. At age 12, Maria was forced to drop out of school to help her mother sell vegetables at the local market. For years, she carried the weight of a dream deferred — a longing to learn, to grow, to become something more. At 19, Maria was introduced to our scholarship and vocational education program through a local church partner. Despite initial hesitation and the disapproval of some family members who saw schooling as impractical, she enrolled. Over the next three years, she completed her secondary education, earned a teaching certification, and began tutoring children in her village. Today, Maria leads a classroom of 34 students and has pioneered a weekend literacy program that has taught over 120 adults to read. She has become a symbol of possibility in her community — proof that one open door can transform not just one life, but an entire generation.",
      quote:
        "This program changed my life and gave me hope for the future. But more than that, it gave me the tools to change the lives of others.",
    },
    {
      name: "David Johnson",
      title: "Breaking the Cycle",
      image: "/images/story-1.jpg",
      story:
        "David grew up in one of Baltimore's most underserved neighborhoods, where generational poverty and limited opportunity had shaped the lives of nearly everyone he knew. His father was incarcerated before David's fifth birthday, and his mother worked two jobs just to keep the lights on. David dropped out of high school at 16 and spent several years moving between odd jobs — construction, deliveries, dishwashing — never earning enough to save, never feeling like he had a future worth planning for. At 24, following a brief period of homelessness, David was referred to our livelihood and entrepreneurship program by a social worker at a local shelter. He was skeptical at first. But the program paired practical business training with mentorship, microfinancing, and emotional support. David identified a gap in his neighborhood: no reliable phone repair service within walking distance. With a $1,200 microloan and months of guidance, he opened a small electronics repair kiosk. Within a year, the kiosk had grown into a storefront. He now employs five full-time staff, all from his neighborhood, and has begun mentoring other young men in the program.",
      quote:
        "I went from having no opportunity to creating opportunities for others. That shift — from surviving to building — is something I never thought was possible for someone like me.",
    },
    {
      name: "Amara Chen",
      title: "Community Champion",
      image: "/images/story-1.jpg",
      story:
        "Amara was born in a remote village in northern Ghana, the eldest daughter of a subsistence farmer. Water was scarce — the nearest borehole was a two-hour walk, and waterborne illness was a leading cause of death among children in her region. Amara lost her younger brother to cholera when she was fifteen. That loss became a turning point. Driven by grief and a fierce determination to protect those she loved, she pursued community health studies at a regional college, funding her education through scholarships and part-time work. After graduating, Amara returned to her village and joined our community development fellowship. Over four years, she mobilized local leaders, partnered with government agencies, and coordinated the installation of three clean water boreholes and a primary healthcare clinic serving over 2,000 people. She trained 40 community health volunteers and launched a maternal health initiative that has reduced infant mortality in the region by an estimated 30%. Amara has since been recognized by the regional government and invited to consult on rural development programs in neighboring districts.",
      quote:
        "When you believe in people, they believe in themselves. I am just a mirror — I reflect back the strength that was always there.",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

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
            Impact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Stories
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from the people whose lives have been transformed by our
            programs and community support.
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
            <div
              key={i}
              className="overflow-hidden flex flex-col cursor-pointer group"
              onClick={() => setSelectedStory(story)}
            >
              <AnimatedCard
                delay={i * 0.2}
                className="overflow-hidden flex flex-col"
              >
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
                    {[...Array(5)].map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false }}
                        transition={{ delay: j * 0.1 }}
                      >
                        <Star className="w-4 h-4 fill-primary text-primary" />
                      </motion.div>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {story.name}
                  </h3>
                  <p className="text-sm text-primary font-semibold mb-3">
                    {story.title}
                  </p>
                  <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-4">
                    {story.story}
                  </p>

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
            </div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStory(null)}
            />

            {/* Modal Panel */}
            <motion.div
              className="relative z-10 bg-background rounded-2xl overflow-hidden w-full max-w-3xl max-h-[90vh] flex flex-row shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Left: Image */}
              <div className="relative w-2/5 flex-shrink-0 hidden sm:block bg-black">
                <Image
                  src={selectedStory.image}
                  alt={selectedStory.name}
                  fill
                  className="object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-bold text-white leading-tight">
                    {selectedStory.name}
                  </h3>
                  <p className="text-sm font-semibold text-primary">
                    {selectedStory.title}
                  </p>
                </div>
              </div>

              {/* Right: Content */}
              <div className="flex flex-col flex-1 overflow-hidden">
                {/* Mobile-only name header */}
                <div className="sm:hidden flex items-center justify-between px-5 pt-5 pb-3 border-b border-border">
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {selectedStory.name}
                    </h3>
                    <p className="text-xs font-semibold text-primary">
                      {selectedStory.title}
                    </p>
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 transition-colors z-10"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Scrollable body */}
                <div className="overflow-y-auto p-6 flex flex-col gap-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-primary text-primary"
                      />
                    ))}
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedStory.story}
                  </p>

                  <motion.blockquote
                    className="border-l-4 border-primary pl-4 italic text-foreground text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    &quot;{selectedStory.quote}&quot;
                  </motion.blockquote>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
