"use client";

import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background dark:bg-[#1a1411] backdrop-blur-xl bg-opacity-90">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold font-display text-[#28180d] dark:text-surface-low tracking-tight">
            The Modern Hearth
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/market" className="text-primary dark:text-primary-container border-b-2 border-primary font-bold pb-1 font-body">Market</Link>
            <Link href="/heritage" className="text-[#28180d]/70 dark:text-surface-low/70 font-medium hover:text-primary transition-colors duration-300 font-body">Heritage</Link>
            <Link href="/about" className="text-[#28180d]/70 dark:text-surface-low/70 font-medium hover:text-primary transition-colors duration-300 font-body">About</Link>
            <Link href="/faq" className="text-[#28180d]/70 dark:text-surface-low/70 font-medium hover:text-primary transition-colors duration-300 font-body">FAQ</Link>
            <Link href="/contact" className="text-[#28180d]/70 dark:text-surface-low/70 font-medium hover:text-primary transition-colors duration-300 font-body">Contact</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface hover:text-primary transition-all duration-300 scale-95 active:opacity-80">
            <span className="material-symbols-outlined">location_on</span>
          </button>
          <button className="p-2 text-on-surface hover:text-primary transition-all duration-300 scale-95 active:opacity-80">
            <span className="material-symbols-outlined">payments</span>
          </button>
          <button className="p-2 text-on-surface hover:text-primary transition-all duration-300 scale-95 active:opacity-80 relative">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-tertiary rounded-full"></span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-outline-variant/30">
            {/* Placeholder for Clerk UserButton later */}
            <div className="w-full h-full bg-surface-dim flex items-center justify-center">
              <span className="material-symbols-outlined text-on-surface">person</span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-surface-low dark:bg-[#28180d] h-px w-full"></div>
    </header>
  );
}