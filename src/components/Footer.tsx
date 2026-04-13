import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface dark:bg-[#1a1411] border-t border-[#dfc0b7]/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-screen-2xl mx-auto">
        <div className="space-y-6">
          <h3 className="font-display font-black text-xl text-[#28180d] dark:text-surface-low">The Modern Hearth</h3>
          <p className="text-[#28180d]/60 dark:text-surface-low/60 text-sm leading-relaxed">
            Celebrating the rich culinary heritage of the Afro-Caribbean diaspora through curated produce and community connection.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined">share</span>
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined">chat</span>
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold text-on-background mb-6">Explore</h4>
          <ul className="space-y-4 font-body text-sm">
            <li><Link href="#" className="text-[#28180d]/60 dark:text-surface-low/60 hover:text-primary underline decoration-2 underline-offset-4 transition-all">Sitemap</Link></li>
            <li><Link href="#" className="text-[#28180d]/60 dark:text-surface-low/60 hover:text-primary underline decoration-2 underline-offset-4 transition-all">Cultural Origins</Link></li>
            <li><Link href="#" className="text-[#28180d]/60 dark:text-surface-low/60 hover:text-primary underline decoration-2 underline-offset-4 transition-all">Sustainability</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-on-background mb-6">Support</h4>
          <ul className="space-y-4 font-body text-sm">
            <li><Link href="#" className="text-[#28180d]/60 dark:text-surface-low/60 hover:text-primary underline decoration-2 underline-offset-4 transition-all">Shipping</Link></li>
            <li><Link href="#" className="text-[#28180d]/60 dark:text-surface-low/60 hover:text-primary underline decoration-2 underline-offset-4 transition-all">Privacy Policy</Link></li>
            <li><Link href="#" className="text-[#28180d]/60 dark:text-surface-low/60 hover:text-primary underline decoration-2 underline-offset-4 transition-all">Terms of Service</Link></li>
          </ul>
        </div>
        <div className="bg-surface-highest/30 p-6 rounded-2xl">
          <h4 className="font-display font-bold text-on-background mb-4 text-sm uppercase tracking-widest">Store Location</h4>
          <p className="text-[#28180d]/60 dark:text-surface-low/60 text-sm italic mb-4">Visit our flagship hearth in the city.</p>
          <div className="aspect-video w-full rounded-lg overflow-hidden grayscale bg-surface-dim">
            {/* Map placeholder */}
          </div>
        </div>
      </div>
      <div className="px-12 py-8 border-t border-[#dfc0b7]/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[#28180d]/60 dark:text-surface-low/60 text-sm">© 2024 The Modern Hearth. Curated Heritage Grains & Spices.</p>
        <div className="flex gap-6 text-xs font-bold text-on-background/40">
          <span>MASTERCARD</span>
          <span>VISA</span>
          <span>AMEX</span>
          <span>PAYPAL</span>
        </div>
      </div>
    </footer>
  );
}