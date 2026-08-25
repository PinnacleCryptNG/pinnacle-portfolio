'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'CREATE', href: '#create' },
  { name: 'ORGANIZE', href: '#organize' },
  { name: 'SHIP', href: '#ship' },
  { name: 'ABOUT', href: '#about' },
  { name: 'CONTACT', href: '#contact' },
];

export default function Navigation() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-8 md:px-12 pointer-events-none"
    >
      <Link href="/" className="text-xl font-serif pointer-events-auto hover:opacity-70 transition-opacity">
        PINNACLE
      </Link>
      
      <div className="flex gap-4 sm:gap-8 md:gap-12 pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href}
            className="text-xs tracking-[0.2em] font-medium hover:text-accent transition-colors"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </motion.nav>
  );
}
