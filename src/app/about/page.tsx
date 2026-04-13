import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Header />
      <main className="grow pt-30 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24 relative">
             <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none -z-10"></div>
             <div>
                <span className="bg-tertiary-container text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-6 inline-block font-display">Our Roots</span>
                <h1 className="text-6xl font-display font-black leading-[1.1] tracking-tighter mb-6">
                  Preserving the <span className="text-primary italic font-medium">Soul</span> of the Diaspora.
                </h1>
                <p className="text-on-surface font-body text-lg leading-relaxed mb-8">
                  The Modern Hearth is more than a market. It is a digital sanctuary for heritage grains, sun-dried spices, and the ancestral wisdom of Afro-Caribbean soil.
                </p>
                <div className="flex gap-4">
                  <Link href="/market" className="bg-primary text-white font-display font-bold py-3 px-6 rounded-xl hover:bg-primary-container transition-colors shadow-lg shadow-primary/20">Explore the Heritage</Link>
                  <button className="font-display font-bold text-tertiary underline underline-offset-4 decoration-2 px-4 hover:text-tertiary-container transition-colors">Read our Journey</button>
                </div>
             </div>
             <div className="aspect-3/4 lg:aspect-auto lg:h-150 rounded-3xl overflow-hidden shadow-ambient relative">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHP-0SOGoAiti8RjF3ys9B3fih6af6aCK4F1TQ-MiHQPfKOcOTSpIGB-N1aYYBaj_DpGRuQkDnpnY00v-ImFL6n2gcnyk11_txLBQFiERLJl0X-U1ugZsmYuLkPaAmR2bvNsVb9N2ms1YxiyuRf999Hebne9jWNvACjhTN_g4JJtPx6Halu0QYF8W8hCnMiFxKW6Q6nat0YBygFtX6X03Hv8t8Bh7ZcTbSzi4uiyl2mlLhk4fEXRZ4bu963HQssh-Zpv23eqLQFZwI" alt="Heritage Farming" className="w-full h-full object-cover" />
             </div>
          </div>

          {/* Pillars */}
          <div className="mb-24">
            <h2 className="text-3xl font-display font-black mb-8 border-b ghost-border-b pb-4">The Pillars of the Hearth</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-surface-lowest ghost-border p-8 rounded-3xl hover:shadow-ambient transition-shadow">
                  <span className="material-symbols-outlined text-primary mb-4 text-[32px]">verified_user</span>
                  <h3 className="font-display font-bold text-xl mb-3">Authenticity</h3>
                  <p className="font-body text-sm text-on-surface leading-relaxed">We source directly from local cooperatives in West Africa and the Caribbean, bypassing industrial middlemen to ensure every grain is true to its origin.</p>
               </div>
               <div className="bg-surface p-8 rounded-3xl ghost-border hover:shadow-ambient transition-shadow">
                  <span className="material-symbols-outlined text-secondary-foreground mb-4 text-[32px]">groups</span>
                  <h3 className="font-display font-bold text-xl mb-3">Community</h3>
                  <p className="font-body text-sm text-on-surface leading-relaxed mb-4">Our network supports over 200 small-scale farmers, providing fair wages and reinvesting 10% of our profits.</p>
                  <Link href="#" className="text-sm font-bold font-body flex items-center gap-1 group hover:text-primary transition-colors">Meet our Farmers <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span></Link>
               </div>
               <div className="bg-secondary-fixed/50 ghost-border p-8 rounded-3xl hover:shadow-ambient transition-shadow">
                  <span className="material-symbols-outlined text-secondary-foreground mb-4 text-[32px]">energy_savings_leaf</span>
                  <h3 className="font-display font-bold text-xl mb-3">Preservation</h3>
                  <p className="font-body text-sm text-on-surface leading-relaxed">We are cataloging the "at-risk" flavors of our heritage. By creating demand for traditional crops, we ensure they aren't lost.</p>
               </div>
            </div>
          </div>

          {/* Rhythm Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
             <div className="aspect-square rounded-3xl overflow-hidden shadow-ambient">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPP2vl8dTn9OYQTpWKdNLZFXUXgc2ztxZf0NaBAIDn0TkSbnVRmV1MON84u6los-eUAMdZcWut1zkbpEaMoY013nPoNFF_RvLX-DbVs_qiYF66LlRySu1qGtAg1j-gLx2yCWAlouU1_1KGgrna_cnC4QXGu0oVxGsUQxkyIL29AkJe7DN_BxE80fgTe0ZaHeoQJRk1Cohv6gt4kJMZpWqKzVgLjBb9_TWgeYVdfrkLLrhj3LDmwPuzbZU5aGx3RQzCBrfT0qlEqO0z" alt="Cooking Pot" className="w-full h-full object-cover" />
             </div>
             <div>
               <h2 className="text-4xl font-display font-black leading-tight mb-6">The Rhythm of the <span className="text-tertiary">Kitchen.</span></h2>
               <p className="font-body text-on-surface leading-relaxed mb-4">For generations, the kitchen has been the heartbeat of the Afro-Caribbean home. It's where stories are told, music is felt, and the complex chemistry of spices creates a sense of belonging.</p>
               <p className="font-body text-on-surface leading-relaxed mb-8">The Modern Hearth was born from a simple realization: these flavors are disappearing from our metropolitan tables. We decided to build a bridge between the village markets of the motherland and the modern pantries of the world.</p>
               <blockquote className="border-l-4 border-secondary pl-6 py-2">
                 <p className="font-display font-bold text-xl italic text-on-background">"To know the spice is to know the soil."</p>
               </blockquote>
             </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-[#28180d] rounded-[2.5rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
             <div className="relative z-10">
               <h2 className="text-4xl lg:text-5xl font-display font-black text-white mb-4">Join the Movement of Flavor.</h2>
               <p className="font-body text-white/80 mb-10 max-w-lg mx-auto">Support the artisans and farmers who keep our culinary heritage alive. Every purchase tells a story.</p>
               <div className="flex justify-center gap-4">
                 <Link href="/market" className="bg-secondary text-secondary-foreground font-display font-bold py-3 px-8 rounded-xl hover:brightness-105 transition-all shadow-lg">Browse the Collection</Link>
                 <Link href="/contact" className="border border-outline-variant/50 text-white font-display font-bold py-3 px-8 rounded-xl hover:bg-white/10 transition-colors">Partner With Us</Link>
               </div>
             </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}