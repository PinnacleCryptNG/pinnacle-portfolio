'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { contentData, ContentItem } from '@/data/content';

const ContentCard = ({ item }: { item: ContentItem }) => {
  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col justify-between p-6 border-b border-foreground/10 hover:bg-foreground/[0.02] transition-colors"
    >
      <div className="flex justify-between items-start mb-12">
        <span className="text-[10px] tracking-[0.2em] font-mono text-foreground/40 uppercase">
          {item.category || item.type}
        </span>
        <ArrowUpRight className="w-4 h-4 text-foreground/20 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
      </div>
      
      <h3 className="text-xl md:text-2xl font-serif group-hover:text-accent transition-colors">
        {item.title}
      </h3>
    </motion.a>
  );
};

export default function ContentShowcase() {
  const articles = contentData.filter(i => i.type === 'article');
  const posts = contentData.filter(i => i.type === 'post');

  return (
    <section id="create" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
        {/* Header */}
        <div className="md:col-span-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <h2 className="text-xs tracking-[0.3em] font-medium text-accent mb-6 uppercase">
              01 — CREATE
            </h2>
            <p className="text-3xl md:text-4xl font-serif mb-8 leading-tight">
              I turn complex technology into stories people understand.
            </p>
            <div className="w-12 h-px bg-foreground/20" />
          </motion.div>
        </div>

        {/* Content List */}
        <div className="md:col-span-8">
          <div className="mb-24">
            <h4 className="text-[10px] tracking-[0.3em] font-mono text-foreground/40 mb-8 uppercase">
              Featured Articles
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {articles.map((item, idx) => (
                <ContentCard key={idx} item={item} />
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] font-mono text-foreground/40 mb-8 uppercase">
              Selected Insights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {posts.map((item, idx) => (
                <ContentCard key={idx} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
