import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Header />
      <main className="grow pt-30 pb-24 relative">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none -z-10"></div>

        <div className="container mx-auto px-6 max-w-7xl">
          
          {/* Header & Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-center">
            <div>
              <h1 className="text-6xl font-display font-black leading-[1.1] tracking-tighter mb-6">
                Get in <span className="text-primary italic font-medium">Touch</span>
              </h1>
              <p className="text-on-surface font-body text-lg leading-relaxed max-w-md">
                Whether you're looking for a specific heritage grain or interested in wholesale partnerships, our hearth is always open for conversation.
              </p>
            </div>
            <div className="relative">
              {/* Decorative offset background */}
              <div className="absolute -bottom-6 -left-6 w-full h-full bg-secondary-fixed rounded-3xl -z-10"></div>
              <div className="aspect-4/3 rounded-3xl overflow-hidden shadow-ambient bg-surface">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPCJE5xcZs9Erqdz9dWdeqWouommwn5acEthOky2R1MZncPKNqQZvS3fR8xzXmYiX5DrdG54T1aogPJotEVjJeGpQCmDNWerkd0YI2N0ecRzs3WBmIgB90xfP3o1Qge-MoMOR2Tw7sMPlSHyujFWzS39kVm24iEwQkD5Jb8SNyNjKjvvqloK15j_cec6RhUC1A5PjtJKIyno-IX82qh5ajKEaZ7_NIaGPstfXSi__ay_MreeqHRJXaYCQ1Gym7xLzpImbX9Ej0azy2" alt="Spice Market" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
             {/* Contact Form */}
             <div className="lg:col-span-8 bg-surface-lowest ghost-border rounded-4xl p-8 lg:p-12 shadow-ambient">
               <h2 className="text-2xl font-display font-black mb-8">Send a Message</h2>
               <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body font-bold text-sm mb-2">Full Name</label>
                      <input type="text" placeholder="Kofi Mensah" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                    <div>
                      <label className="block font-body font-bold text-sm mb-2">Email Address</label>
                      <input type="email" placeholder="kofi@example.com" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-bold text-sm mb-3">Inquiry Type</label>
                    <div className="flex flex-wrap gap-3">
                      <button type="button" className="bg-secondary-fixed text-secondary-foreground font-bold font-body text-xs px-4 py-2 rounded-full">General</button>
                      <button type="button" className="bg-surface-variant text-on-surface font-bold font-body text-xs px-4 py-2 rounded-full hover:bg-surface-dim transition-colors">Wholesale</button>
                      <button type="button" className="bg-surface-variant text-on-surface font-bold font-body text-xs px-4 py-2 rounded-full hover:bg-surface-dim transition-colors">Heritage Inquiry</button>
                      <button type="button" className="bg-surface-variant text-on-surface font-bold font-body text-xs px-4 py-2 rounded-full hover:bg-surface-dim transition-colors">Shipping</button>
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-bold text-sm mb-2">Your Message</label>
                    <textarea rows={5} placeholder="Tell us what's on your mind..." className="w-full bg-surface-low border-none rounded-xl px-4 py-3 font-body focus:ring-2 focus:ring-primary outline-none resize-none"></textarea>
                  </div>

                  <div className="flex justify-end">
                    <button type="button" className="bg-primary text-white font-display font-bold py-3 px-8 rounded-xl flex items-center gap-2 hover:bg-primary-container transition-colors shadow-lg shadow-primary/20">
                      Send Message <span className="material-symbols-outlined text-[18px]">send</span>
                    </button>
                  </div>
               </form>
             </div>

             {/* Contact Info Cards */}
             <div className="lg:col-span-4 space-y-6">
                <div className="bg-primary-fixed/50 ghost-border p-8 rounded-3xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white"><span className="material-symbols-outlined text-[20px]">chat</span></div>
                    <h3 className="font-display font-bold text-lg text-primary-container">WhatsApp Support</h3>
                  </div>
                  <p className="font-body text-sm text-primary-container mb-4">Real-time assistance for your orders and culinary questions.</p>
                  <a href="#" className="font-display font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">Chat with us <span className="material-symbols-outlined text-[16px]">arrow_forward</span></a>
                </div>

                <div className="bg-surface ghost-border p-8 rounded-3xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center text-on-background"><span className="material-symbols-outlined text-[20px]">mail</span></div>
                    <h3 className="font-display font-bold text-lg">Email Us</h3>
                  </div>
                  <p className="font-body text-sm text-on-surface mb-4">Our team typically responds within 4 business hours.</p>
                  <a href="mailto:support@modernhearth.com" className="font-display font-bold text-on-background flex items-center gap-1 hover:gap-2 transition-all text-sm">support@modernhearth.com <span className="material-symbols-outlined text-[16px]">arrow_forward</span></a>
                </div>

                <div className="bg-surface ghost-border p-8 rounded-3xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-white"><span className="material-symbols-outlined text-[20px]">public</span></div>
                    <h3 className="font-display font-bold text-lg">Sourcing</h3>
                  </div>
                  <p className="font-body text-sm text-on-surface">We partner with over 40 small-holder farmers across West Africa and the Caribbean to bring you authentic flavors.</p>
                </div>
             </div>
          </div>

          {/* Wholesale Banner */}
          <div className="bg-[#4a3f35] rounded-4xl p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden mb-24 shadow-2xl">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeC5LFmSbhqKiolNwn84Zi24pXn2LA0WsNAMyyOLL-vNtJezdgOHybvr8NSVB81wRSs0RuIZBJBXx-McjEJQ9q4d4nfzDbaw0xVlGBOqP-RbnlcWdqhqulIdctVHBxout-9dsO90O4taT2EQRudP52x32oUzfKnP-69lyokOcYNLij2ysrzkmOdbTeXZtMuCb_ZhoAbWeyFqZKAXm_XNuwfMX0FxHsQkv7ROeVO2V5sstQi5wBGcWMjq0AyAaeFdTJk2GP9pr_FdSX" alt="Spices" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30" />
             <div className="relative z-10 text-white max-w-xl">
               <span className="bg-tertiary-container text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block font-display">Wholesale & HoReCa</span>
               <h2 className="text-4xl font-display font-black leading-tight mb-4">Elevate your kitchen with authentic heritage grains.</h2>
               <p className="font-body text-white/80">Supplying premium restaurants, boutique grocers, and culinary labs worldwide.</p>
             </div>
             <button className="relative z-10 shrink-0 bg-secondary text-secondary-foreground font-display font-bold py-4 px-8 rounded-xl hover:brightness-105 transition-all shadow-lg whitespace-nowrap">
               Request Catalog
             </button>
          </div>

          {/* Our Roots (Locations) */}
          <div className="text-center">
            <h2 className="text-3xl font-display font-black mb-2">Our Roots</h2>
            <p className="font-body text-on-surface mb-12">Headquartered in Accra with hubs in Kingston and London.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div>
                <div className="aspect-square rounded-full overflow-hidden mb-4 shadow-ambient max-w-60 mx-auto border-4 border-surface-lowest">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi0zarItdm3xEpWvHIKZwla1jz5uUgqSJ5Tz60ehbLOA4nbG4AZY-iFe2D9q4N7qRQeLhtk37sV7DbpHmKog5tz8RS8wmdqJfRFaH9LFsynUbvudnEwmKLdgPaekO99ouegq3Eoin8VYt_l7QZ2wUGbATxphklqbe_PIm1CL0IGdRTnXUfAlRBAGReZ-P0IpANu3QcNBj47d3bezY1ga_T1p-FlmL_ZEuGzv9p2W3lbPa7PzIGKUmI_ogBu7Wjbs6_x0f-NuQlmQ8W" alt="Kingston" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display font-bold text-lg">Caribbean Hub</h3>
                <p className="font-body text-sm text-on-surface">Kingston, Jamaica</p>
              </div>
              <div>
                <div className="aspect-square rounded-full overflow-hidden mb-4 shadow-ambient max-w-60 mx-auto border-4 border-surface-lowest">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDETzrEf26nuz131BB89O-WZOZQj5GVoHC9VUZ7MJ7j4AvG3qvX3pntuDiigcQrb5mNRuzgJaIb9_3fO0lVS_yU1S9jHWLAndKoHraOLn_u2y14ZXc82ZtMzpWTiKhyRWm_xbDmHx8ECbaoToSTSKHXO1UXzHwmktv6mnQ0dWC5tTkY2nYpBC-d9GtjbWQCb1P1HnrRKjRhR4PdQud-S-qZqgxHJM2yr0w7qr4GENrI_v3aESz--7Xc9iEIH39yv8svWXN2P2UJ-UtK" alt="Accra" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display font-bold text-lg">Global HQ</h3>
                <p className="font-body text-sm text-on-surface">Accra, Ghana</p>
              </div>
              <div>
                <div className="aspect-square rounded-full overflow-hidden mb-4 shadow-ambient max-w-60 mx-auto border-4 border-surface-lowest">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPP2vl8dTn9OYQTpWKdNLZFXUXgc2ztxZf0NaBAIDn0TkSbnVRmV1MON84u6los-eUAMdZcWut1zkbpEaMoY013nPoNFF_RvLX-DbVs_qiYF66LlRySu1qGtAg1j-gLx2yCWAlouU1_1KGgrna_cnC4QXGu0oVxGsUQxkyIL29AkJe7DN_BxE80fgTe0ZaHeoQJRk1Cohv6gt4kJMZpWqKzVgLjBb9_TWgeYVdfrkLLrhj3LDmwPuzbZU5aGx3RQzCBrfT0qlEqO0z" alt="London" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display font-bold text-lg">Distribution</h3>
                <p className="font-body text-sm text-on-surface">London, UK</p>
              </div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}