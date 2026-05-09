"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Market', href: '/market' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  // Prevent scrolling when the mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b ghost-border-b">
      
      {/* ==========================================
          DESKTOP HEADER (3 Distinct Sections)
          ========================================== */}
      <div className="hidden md:grid grid-cols-3 items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
        
        {/* Section 1: Logo (Left) */}
        <div className="flex justify-start">
          <Link href="/" className="text-2xl font-bold font-display text-on-background tracking-tight">
            The Modern Hearth
          </Link>
        </div>
        
        {/* Section 2: Navigation Menu (Center) */}
        <nav className="flex justify-center items-center gap-8 mt-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href === '/market' && pathname.startsWith('/product'));

            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`font-body transition-colors duration-300 ${
                  isActive 
                    ? "text-primary border-b-2 border-primary font-bold pb-1"
                    : "text-on-background/70 font-medium hover:text-primary pb-1.5"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Section 3: Icons (Right) */}
        <div className="flex justify-end items-center gap-4">
          <button className="p-2 text-on-surface hover:text-primary transition-all duration-300 scale-95 active:opacity-80">
            <span className="material-symbols-outlined">location_on</span>
          </button>
          
          <Link href="/account" className="p-2 text-on-surface hover:text-primary transition-all duration-300 scale-95 active:opacity-80">
            <span className="material-symbols-outlined">payments</span>
          </Link>
          
          <button className="p-2 text-on-surface hover:text-primary transition-all duration-300 scale-95 active:opacity-80 relative">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-tertiary rounded-full"></span>
          </button>
          
          {/* Static User Profile Placeholder */}
          <div className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30 overflow-hidden ml-2">
            <Link href="/sign-in" className="w-full h-full bg-surface-dim flex items-center justify-center hover:bg-surface-variant transition-colors">
              <span className="material-symbols-outlined text-on-surface">person</span>
            </Link>
          </div>
        </div>

      </div>

      {/* ==========================================
          MOBILE HEADER
          ========================================== */}
      <div className="md:hidden flex justify-between items-center w-full px-6 py-4">
        {/* Hamburger Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          className="text-on-background p-1 active:scale-95 transition-transform"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>

        {/* Mobile Logo */}
        <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold font-display text-on-background tracking-tight">
          The Modern Hearth
        </Link>

        {/* Mobile Cart */}
        <button className="p-1 text-on-surface hover:text-primary transition-all duration-300 relative">
          <span className="material-symbols-outlined text-2xl">shopping_bag</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-tertiary rounded-full"></span>
        </button>
      </div>

      {/* ==========================================
          MOBILE DROPDOWN MENU
          ========================================== */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background shadow-2xl border-t border-outline-variant/20 h-[calc(100vh-70px)] overflow-y-auto">
          <div className="flex flex-col px-6 py-8 space-y-6">
            
            {/* Mobile Navigation Links */}
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href === '/market' && pathname.startsWith('/product'));

                return (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-display font-bold text-2xl border-b border-outline-variant/20 pb-4 transition-colors ${
                      isActive ? "text-primary" : "text-on-background"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Secondary Actions */}
            <div className="pt-4 flex flex-col gap-4">
              <Link 
                href="/sign-in" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 text-on-background/80 font-bold text-lg p-4 bg-surface rounded-xl active:scale-[0.98] transition-transform"
              >
                <span className="material-symbols-outlined">person</span> 
                Sign In / Account
              </Link>
              <button 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex justify-start items-center gap-3 text-on-background/80 font-bold text-lg p-4 bg-surface rounded-xl text-left w-full active:scale-[0.98] transition-transform"
              >
                <span className="material-symbols-outlined">location_on</span> 
                Location Settings
              </button>
              <Link 
                href="/account" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 text-on-background/80 font-bold text-lg p-4 bg-surface rounded-xl active:scale-[0.98] transition-transform"
              >
                <span className="material-symbols-outlined">payments</span> 
                Payments & Orders
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}