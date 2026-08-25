'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { productsData, ProductItem } from '@/data/products';

const ProductCard = ({ product, index }: { product: ProductItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative flex flex-col bg-zinc-900/30 border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500"
    >
      <Link href={`/projects/${product.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">View project details for {product.title}</span>
      </Link>
      
      <div className="aspect-video relative overflow-hidden bg-zinc-950">
        {/* Placeholder for product screenshot */}
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent flex items-center justify-center">
          <span className="text-foreground/5 font-serif text-6xl select-none italic">
            {product.title}
          </span>
        </div>
        
        <div className="absolute bottom-4 left-4 flex gap-2">
          {product.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-black/50 backdrop-blur-md border border-white/5 rounded text-[8px] tracking-widest font-mono uppercase text-foreground/60">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-serif mb-2 group-hover:text-accent transition-colors">
          {product.title}
        </h3>
        <p className="text-xs tracking-widest text-foreground/40 font-mono mb-4 uppercase">
          {product.tagline}
        </p>
        <p className="text-sm text-foreground/60 leading-relaxed mb-8 flex-1">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-4 pt-6 border-t border-white/5 relative z-20">
          {product.links.map(link => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[10px] tracking-widest font-mono text-foreground hover:text-accent transition-colors uppercase pointer-events-auto"
            >
              {link.label}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default function ProductShowcase() {
  return (
    <section id="ship" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-xs tracking-[0.3em] font-medium text-accent mb-6 uppercase">
              03 — SHIP
            </h2>
            <h3 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
              From Vibecoding to Production.
            </h3>
            <p className="text-foreground/60 text-lg leading-relaxed">
              I build and deploy functional tools that bridge the gap between creative ideas and technical implementation.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-start md:items-end"
          >
            <span className="text-[10px] tracking-[0.3em] font-mono text-foreground/40 mb-2 uppercase">Status</span>
            <span className="text-xs tracking-widest font-mono text-accent uppercase">Currently Building →</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {productsData.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
