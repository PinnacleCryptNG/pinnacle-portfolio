'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { experienceData, recognitionData, skillsData } from '@/data/experience';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-zinc-900/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
          {/* Personal Positioning & Skills */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <h2 className="text-xs tracking-[0.3em] font-medium text-accent mb-6 uppercase">
                04 — ABOUT
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                A multifaceted builder at the intersection of DeFi and Community.
              </h3>
              <p className="text-foreground/60 text-lg leading-relaxed mb-12">
                With a background in Technical Writing and Business Development, I bridge the gap between complex blockchain protocols and the people who use them.
              </p>
              
              <div className="space-y-12 mb-12">
                {skillsData.map((skillGroup) => (
                  <div key={skillGroup.category}>
                    <h4 className="text-[10px] tracking-[0.3em] font-mono text-foreground/40 mb-4 uppercase">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {skillGroup.items.map((item) => (
                        <span key={item} className="text-sm font-serif italic text-foreground/70">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-accent/5 border border-accent/10 rounded-2xl">
                <h4 className="text-[10px] tracking-[0.3em] font-mono text-accent mb-4 uppercase">Recognition</h4>
                <ul className="space-y-4">
                  {recognitionData.map((item, idx) => (
                    <li key={idx} className="text-xs leading-relaxed text-foreground/70 border-b border-white/5 pb-2 last:border-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Experience List */}
          <div className="md:col-span-7">
            <h4 className="text-[10px] tracking-[0.3em] font-mono text-foreground/40 mb-12 uppercase">
              Selected Experience
            </h4>
            <div className="space-y-12">
              {experienceData.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
                    <h5 className="text-xl md:text-2xl font-serif group-hover:text-accent transition-colors">
                      {exp.company}
                    </h5>
                    <span className="text-[10px] tracking-[0.2em] font-mono text-foreground/30 uppercase">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs tracking-widest text-accent mb-4 uppercase">
                    {exp.role}
                  </p>
                  <p className="text-sm text-foreground/50 leading-relaxed">
                    {exp.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
