'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pt-36 pb-24">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:24px_24px] opacity-30" />
      <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="mx-auto max-w-5xl text-center">
        <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="font-poppins text-4xl font-bold md:text-6xl">
          Crack Your Dream Placement
        </motion.h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
          Master DSA, DBMS, SQL & Interviews with Real Placement Preparation.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/auth/signup"><Button>Join Now</Button></Link>
          <Link href="/courses" className="rounded-xl border border-white/20 px-5 py-2.5">Explore Courses</Link>
        </div>
      </div>
    </section>
  );
}
