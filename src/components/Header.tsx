"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserButton, useAuth } from '@clerk/nextjs';

export default function Header() {
  const pathname = usePathname();
  
  const { isSignedIn } = useAuth(); 

  const navLinks = [
    { name: 'Market', href: '/market' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b ghost-border-b">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto">
        
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold font-display text-on-background tracking-tight">
            The Modern Hearth
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 mt-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === '/market' && pathname.startsWith('/product'));

              return (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className={`font-body transition-colors duration-300 ${
                    isActive 
                      ? "text-primary border-b-2 border-primary font-bold pb-1"
                      : "text-on-background/70 font-medium hover:text-primary pb-[6px]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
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
          
          <div className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30">
            {/* 3. Replaced SignedIn/SignedOut components with a simple ternary operator */}
            {isSignedIn ? (
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-9 h-9"
                  }
                }}
              />
            ) : (
              <Link href="/sign-in" className="w-full h-full bg-surface-dim rounded-full flex items-center justify-center hover:bg-surface-variant transition-colors">
                <span className="material-symbols-outlined text-on-surface">person</span>
              </Link>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}