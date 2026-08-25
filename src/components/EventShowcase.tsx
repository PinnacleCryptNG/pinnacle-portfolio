'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { eventsData, EventItem } from '@/data/events';

const EventCard = ({ event, index }: { event: EventItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 py-16 border-b border-foreground/10"
    >
      <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
        <div className="relative aspect-[4/3] md:aspect-[16/10] bg-zinc-900 overflow-hidden">
          {/* Placeholder for event photography */}
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center">
            <span className="text-foreground/5 font-serif text-8xl select-none uppercase">
              {event.title.split(' ')[0]}
            </span>
          </div>
          <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
        <div className="flex gap-4 items-center mb-6">
          <span className="text-[10px] tracking-[0.2em] font-mono text-accent uppercase">
            {event.date}
          </span>
          <span className="w-1 h-1 rounded-full bg-foreground/20" />
          <span className="text-[10px] tracking-[0.2em] font-mono text-foreground/40 uppercase">
            {event.location}
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-serif mb-6 group-hover:text-accent transition-colors">
          {event.title}
        </h3>

        <div className="space-y-4 mb-8">
          <p className="text-sm text-foreground/60 leading-relaxed max-w-md">
            <span className="text-foreground font-medium block mb-2">{event.role}</span>
            {event.details.join('. ')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-foreground/5">
          {event.metrics.map((metric, mIdx) => (
            <div key={mIdx}>
              <div className="text-xl md:text-2xl font-serif text-accent mb-1">{metric.value}</div>
              <div className="text-[9px] tracking-[0.1em] font-mono text-foreground/40 uppercase whitespace-nowrap">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default function EventShowcase() {
  return (
    <section id="organize" className="py-24 md:py-32 px-6 md:px-12 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-xs tracking-[0.3em] font-medium text-accent mb-6 uppercase">
            02 — ORGANIZE
          </h2>
          <h3 className="text-4xl md:text-6xl font-serif mb-8">
            Building Physical Communities.
          </h3>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
            I lead real-world events that connect people with blockchain technology through education, networking, and hands-on experiences.
          </p>
        </motion.div>

        <div className="space-y-0">
          {eventsData.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
