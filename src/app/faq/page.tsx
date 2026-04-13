import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function FAQPage() {
  const faqs = [
    { question: "How long does shipping take within the US?", answer: "Standard shipping typically takes 3-5 business days. Because our grains and spices are curated from small-scale heritage farms, we ensure they are packed with care in climate-controlled environments before they leave our hearth to yours." },
    { question: "Do you offer international shipping to Europe?", answer: "Yes, we ship to most European countries. International shipping usually takes 7-14 business days depending on customs." },
    { question: "Can I track my order in real-time?", answer: "Absolutely. Once your order ships, you will receive a tracking link via email and on your Account Dashboard." }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Header />
      <main className="grow pt-22 pb-24 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none -z-10"></div>

        {/* Hero Banner */}
        <div className="container mx-auto px-6 max-w-7xl mt-8">
           <div className="h-64 rounded-3xl overflow-hidden relative shadow-ambient mb-8 flex items-center p-12">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQKweM5_i6w017DnI5kyCOojOaqULeA7GTIcaRKCrU5b60umc4s4aoN_2ev02VD7ot-yFo6IGxTfB9pGKtlRCK6eyhtesEpWZQWiIh1ZVfdoRlhbL917dpOpfjJZlFCFgbTbOqKblvapXEu6Yi3CFd_v7Ctct_F7N08s7Bq3l4uI0qySZYPIGTxGiX3ogZEZmABbzbcxlTzDQvbjLVKyCchFEvwu2Kl4JcNp_t8kYZnw2d6fvJjNW0IfmKsR2YaJyacziRAcqwUFDh" alt="Spices" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 text-white">
                <h1 className="text-5xl font-display font-black mb-3">How can we help?</h1>
                <p className="font-body max-w-lg text-white/90">Find answers about our ethically sourced heritage grains, delivery schedules, and the cultural stories behind every spice.</p>
              </div>
           </div>

           {/* Search Bar (Overlapping) */}
           <div className="max-w-4xl mx-auto -mt-16 relative z-20 mb-16 flex gap-4">
              <div className="grow bg-surface-lowest rounded-xl shadow-lg flex items-center px-6 ghost-border">
                <span className="material-symbols-outlined text-on-surface mr-3">search</span>
                <input type="text" placeholder="Search for 'delivery times', 'teff storage', or 'return policy'..." className="w-full bg-transparent border-none py-5 focus:ring-0 font-body text-sm outline-none" />
              </div>
              <button className="bg-primary text-white font-display font-bold px-8 rounded-xl hover:bg-primary-container transition-colors shadow-lg shadow-primary/20">Search FAQ</button>
           </div>
        </div>

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
             
             {/* Sidebar Navigation */}
             <aside className="lg:col-span-3 space-y-6">
                <nav className="flex flex-col gap-2 font-body text-sm font-bold">
                  <a href="#delivery" className="bg-surface p-4 rounded-xl text-primary flex justify-between items-center ghost-border">Delivery & Tracking <span className="material-symbols-outlined text-[18px]">chevron_right</span></a>
                  <a href="#products" className="p-4 rounded-xl text-on-surface hover:bg-surface-low transition-colors flex justify-between items-center ghost-border border-transparent hover:border-outline-variant">Products & Sourcing <span className="material-symbols-outlined text-[18px] opacity-0">chevron_right</span></a>
                  <a href="#returns" className="p-4 rounded-xl text-on-surface hover:bg-surface-low transition-colors flex justify-between items-center ghost-border border-transparent hover:border-outline-variant">Returns & Refunds <span className="material-symbols-outlined text-[18px] opacity-0">chevron_right</span></a>
                </nav>

                <div className="bg-surface-high p-6 rounded-2xl">
                  <h4 className="font-display font-bold text-on-background mb-2">Need a real human?</h4>
                  <p className="text-xs text-on-surface mb-4 font-body">Our culinary heritage experts are available Mon-Fri.</p>
                  <a href="/contact" className="text-tertiary text-sm font-bold font-display underline underline-offset-4 decoration-2 flex items-center gap-1 group">
                    Contact Support <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </a>
                </div>
             </aside>

             {/* Main FAQ Content */}
             <section className="lg:col-span-9 space-y-16">
                
                {/* Delivery Category */}
                <div id="delivery">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground"><span className="material-symbols-outlined">local_shipping</span></div>
                    <h2 className="text-2xl font-display font-black">Delivery & Tracking</h2>
                  </div>
                  <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                      <details key={idx} className="group bg-surface-lowest ghost-border rounded-2xl p-6 transition-all hover:shadow-ambient" open={idx === 0}>
                        <summary className="flex justify-between items-center font-bold font-body cursor-pointer list-none text-on-background">
                          {faq.question}
                          <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-outline-variant">expand_more</span>
                        </summary>
                        <p className="mt-4 text-sm text-on-surface font-body leading-relaxed">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </div>

                {/* Bottom Support Banner */}
                <div className="bg-[#3f2c20] rounded-4xl p-10 flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden">
                   <div className="relative z-10">
                     <h3 className="text-2xl font-display font-black text-white mb-2">Still haven't found what you're looking for?</h3>
                     <p className="font-body text-white/80 text-sm max-w-md mb-6">Our concierge team is dedicated to sharing the wisdom of heritage ingredients and helping with your order.</p>
                     <div className="flex gap-4">
                       <button className="bg-secondary text-secondary-foreground font-display font-bold py-3 px-6 rounded-xl hover:brightness-105 transition-all text-sm">Chat with us</button>
                       <button className="border border-outline-variant/50 text-white font-display font-bold py-3 px-6 rounded-xl hover:bg-white/10 transition-colors text-sm">Email Support</button>
                     </div>
                   </div>
                   <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center relative shadow-2xl shrink-0">
                      <span className="material-symbols-outlined text-white text-[64px]">forum</span>
                      <div className="absolute top-2 right-2 w-6 h-6 bg-secondary rounded-full border-4 border-[#3f2c20]"></div>
                   </div>
                </div>

             </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}