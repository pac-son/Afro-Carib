import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-217.5 flex items-center overflow-hidden px-8 py-20 bg-surface-low pattern-overlay">
          <div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-body text-sm font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                Fresh Arrival
              </div>
              <h1 className="text-7xl lg:text-8xl font-display font-black text-on-background leading-[0.9] tracking-tighter">
                Soulful <br /> <span className="text-primary italic font-light">Abundance.</span>
              </h1>
              <p className="text-xl text-on-surface max-w-lg leading-relaxed font-body">
                From the sun-baked soil of the Caribbean to the vibrant rhythms of West Africa, we bring the hearth of our heritage to your table.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-display font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20 flex items-center gap-2 group">
                  Explore the Market
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
                <button className="px-8 py-4 ghost-border text-on-surface rounded-xl font-display font-bold hover:bg-surface-highest transition-all">
                  Our Story
                </button>
              </div>
            </div>
            <div className="relative">
              <div className=" aspect-4/5]rounded-2xl overflow-hidden shadow-2xl relative z-10 bg-surface-dim">
                <img className="w-full h-full object-cover" alt="Hero Fruit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMZY8pWZm_4xMTrkkisO9_LRcf1ALUXWxneOMJKZjjGEgNgYCBh9495NQpRt6GWdwa7lNNORVUyZvSopIFieDOLMDUbhQzcQ80FORKTGWoy7csxej8pb_fhlZTIibPgWIb7OEwT1UUGYF9Vm-ysgbJ-BZFQ32TYU12I2xSS-Lm7zDI0ek_6GzEaWrOrNBJ_sgR3RWMsiR8OM-3iZPmsSiQ9qj4mix9KFDA7oAMkg72c-XUYypW4kpkkMo9Cfc65gPNpje8kgUKhrE9" />
                <div className="absolute inset-0 bg-background-image-hero-gradient mix-blend-multiply opacity-20"></div>
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
              <div className="absolute -bottom-8 -left-8 p-6 bg-surface-highest rounded-2xl shadow-xl z-20 max-w-50">
                <p className="font-display font-bold text-tertiary leading-tight">100% Sustainably Sourced</p>
                <p className="text-xs mt-2 text-on-surface">Supporting local farmers from Accra to Kingston.</p>
              </div>
            </div>
          </div>
        </section>

        {/* The Spice Route Section */}
        <section className="py-24 px-8 max-w-screen-2xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-5xl font-display font-black text-on-background tracking-tight">The Spice Route</h2>
              <p className="text-lg text-on-surface mt-4 max-w-md">Curated collections of aromatics that define generations of flavor.</p>
            </div>
            <button className="text-tertiary font-display font-bold flex items-center gap-2 hover:gap-4 transition-all underline decoration-2 underline-offset-4">
              View All Collections
              <span className="material-symbols-outlined">east</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-175">
            {/* Bento Items mapped exactly from your HTML... */}
            <div className="md:col-span-8 group relative rounded-2xl overflow-hidden bg-surface-high transition-all duration-500 hover:shadow-2xl">
                <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="West African Heat" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQKweM5_i6w017DnI5kyCOojOaqULeA7GTIcaRKCrU5b60umc4s4aoN_2ev02VD7ot-yFo6IGxTfB9pGKtlRCK6eyhtesEpWZQWiIh1ZVfdoRlhbL917dpOpfjJZlFCFgbTbOqKblvapXEu6Yi3CFd_v7Ctct_F7N08s7Bq3l4uI0qySZYPIGTxGiX3ogZEZmABbzbcxlTzDQvbjLVKyCchFEvwu2Kl4JcNp_t8kYZnw2d6fvJjNW0IfmKsR2YaJyacziRAcqwUFDh" />
                <div className="absolute inset-0 bg-linear-to-t from-[#28180d]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-10">
                    <span className="px-3 py-1 bg-tertiary-container text-white rounded-full text-xs font-bold font-body mb-4 inline-block">LEGACY SERIES</span>
                    <h3 className="text-4xl font-display font-bold text-white mb-4">West African Heat</h3>
                    <p className="text-white/80 max-w-md mb-6">Featuring our signature Scotch Bonnet and Shito blends, ground with traditional methods.</p>
                    <button className="bg-white text-on-background px-6 py-3 rounded-xl font-bold font-display text-sm hover:bg-secondary-fixed transition-colors">Shop the Blend</button>
                </div>
            </div>
             {/* Bento Item 2 */}
            <div className="md:col-span-4 group relative rounded-2xl overflow-hidden bg-surface-highest transition-all duration-500">
                <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Caribbean Soul" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeC5LFmSbhqKiolNwn84Zi24pXn2LA0WsNAMyyOLL-vNtJezdgOHybvr8NSVB81wRSs0RuIZBJBXx-McjEJQ9q4d4nfzDbaw0xVlGBOqP-RbnlcWdqhqulIdctVHBxout-9dsO90O4taT2EQRudP52x32oUzfKnP-69lyokOcYNLij2ysrzkmOdbTeXZtMuCb_ZhoAbWeyFqZKAXm_XNuwfMX0FxHsQkv7ROeVO2V5sstQi5wBGcWMjq0AyAaeFdTJk2GP9pr_FdSX" />
                <div className="absolute inset-0 bg-secondary/20 mix-blend-multiply"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-linear-to-t from-secondary/90 to-transparent">
                    <h3 className="text-2xl font-display font-bold text-white mb-2">Caribbean Soul</h3>
                    <p className="text-white/90 text-sm font-body">Pimento, Nutmeg, and Sweet Allspice essentials.</p>
                </div>
            </div>
             {/* Bento Item 3 */}
             <div className="md:col-span-4 group relative rounded-2xl overflow-hidden bg-surface-low">
                <div className="p-8 h-full flex flex-col justify-between">
                    <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant_menu</span>
                    <div>
                        <h3 className="text-2xl font-display font-bold text-on-background mb-2">Heritage Recipe Kit</h3>
                        <p className="text-on-surface text-sm mb-6 leading-relaxed">Everything you need for the perfect Jollof Rice or Jamaican Curry Goat.</p>
                        <a className="inline-flex items-center gap-2 text-primary font-bold font-body group" href="#">
                            Learn More <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                        </a>
                    </div>
                </div>
            </div>
            {/* Bento Item 4 */}
            <div className="md:col-span-8 group relative rounded-2xl overflow-hidden bg-surface transition-all duration-500">
                <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Smoked Collection" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi0zarItdm3xEpWvHIKZwla1jz5uUgqSJ5Tz60ehbLOA4nbG4AZY-iFe2D9q4N7qRQeLhtk37sV7DbpHmKog5tz8RS8wmdqJfRFaH9LFsynUbvudnEwmKLdgPaekO99ouegq3Eoin8VYt_l7QZ2wUGbATxphklqbe_PIm1CL0IGdRTnXUfAlRBAGReZ-P0IpANu3QcNBj47d3bezY1ga_T1p-FlmL_ZEuGzv9p2W3lbPa7PzIGKUmI_ogBu7Wjbs6_x0f-NuQlmQ8W" />
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="absolute inset-0 p-10 flex items-center">
                    <div className="max-w-sm">
                        <h3 className="text-3xl font-display font-bold text-white mb-4">The Smoked Collection</h3>
                        <p className="text-white/90 mb-6">Discover our wood-fired dried fish and shrimp, essential for authentic depth.</p>
                    </div>
                </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}