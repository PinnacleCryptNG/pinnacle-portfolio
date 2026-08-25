'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Idea',
    description: 'The spark of a concept, often born from a real-world problem or a community need.',
  },
  {
    title: 'Prompt',
    description: 'Translating concepts into structured natural language to steer AI models and logic.',
  },
  {
    title: 'Prototype',
    description: 'Building the first functional version—the "vibe" made manifest in code.',
  },
  {
    title: 'Iterate',
    description: 'Refining the logic, UI, and UX based on feedback and performance.',
  },
  {
    title: 'Deploy',
    description: 'Moving from local development to a live, global environment.',
  },
  {
    title: 'Ship',
    description: 'Delivering a finished, functional product to the community.',
  },
];

export default function Journey() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-xs tracking-[0.3em] font-medium text-accent mb-6 uppercase">
              The Process
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif leading-tight">
              From Vibecoding <br /> to Shipping.
            </h3>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-black/50 font-mono text-[10px] tracking-widest uppercase md:text-right"
          >
            A Journey in Modern <br /> Building / 2024—2026
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6"
            >
              <span className="text-accent font-mono text-xs mt-1">
                0{idx + 1}
              </span>
              <div>
                <h4 className="text-2xl font-serif mb-4 uppercase italic">
                  {step.title}
                </h4>
                <p className="text-sm text-black/60 leading-relaxed max-w-[280px]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
