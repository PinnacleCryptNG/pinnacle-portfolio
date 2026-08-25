'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { productsData } from '@/data/products';
import Navigation from '@/components/Navigation';

export default function ProjectPage() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-foreground">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Project Not Found</h1>
          <Link href="/" className="text-accent hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link 
            href="/#ship" 
            className="flex items-center gap-2 text-xs tracking-widest text-foreground/40 hover:text-accent transition-colors mb-12 uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
            {product.title}
          </h1>
          <p className="text-xl md:text-2xl text-foreground/60 font-serif italic mb-12">
            {product.tagline}
          </p>

          <div className="aspect-video w-full bg-zinc-900 rounded-3xl mb-16 overflow-hidden border border-white/5">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-transparent">
               <span className="text-foreground/5 font-serif text-8xl md:text-9xl select-none italic">
                {product.title}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="md:col-span-2">
              <h2 className="text-[10px] tracking-[0.3em] font-mono text-accent mb-6 uppercase">Overview</h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                {product.description}
              </p>
            </div>
            <div>
              <h2 className="text-[10px] tracking-[0.3em] font-mono text-accent mb-6 uppercase">Stack</h2>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] tracking-widest font-mono uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5">
            <h2 className="text-[10px] tracking-[0.3em] font-mono text-accent mb-8 uppercase">Resources</h2>
            <div className="flex flex-col gap-4">
              {product.links.map(link => (
                <a 
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] transition-all group"
                >
                  <span className="tracking-widest font-mono text-sm uppercase">{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-foreground/20 group-hover:text-accent transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-foreground/40 text-sm mb-8 italic font-serif">Thanks for exploring my work.</p>
          <Link href="/#contact" className="text-2xl font-serif hover:text-accent transition-colors">Get in touch →</Link>
        </div>
      </footer>
    </main>
  );
}
