import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default function MarketPage() {
  // Maintaining the mock data, which I will replace with NeonDB data later today
  const products = [
    { id: '1', name: 'Premium Ancient Fonio', description: 'Grown in the Sahel, Senegal', price: 12.50, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQKweM5_i6w017DnI5kyCOojOaqULeA7GTIcaRKCrU5b60umc4s4aoN_2ev02VD7ot-yFo6IGxTfB9pGKtlRCK6eyhtesEpWZQWiIh1ZVfdoRlhbL917dpOpfjJZlFCFgbTbOqKblvapXEu6Yi3CFd_v7Ctct_F7N08s7Bq3l4uI0qySZYPIGTxGiX3ogZEZmABbzbcxlTzDQvbjLVKyCchFEvwu2Kl4JcNp_t8kYZnw2d6fvJjNW0IfmKsR2YaJyacziRAcqwUFDh', tag: { label: 'HERITAGE', type: 'heritage' as const } },
    { id: '2', name: 'Jamaican Scotch Bonnet', description: 'St. Mary Parish, Jamaica', price: 4.99, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeC5LFmSbhqKiolNwn84Zi24pXn2LA0WsNAMyyOLL-vNtJezdgOHybvr8NSVB81wRSs0RuIZBJBXx-McjEJQ9q4d4nfzDbaw0xVlGBOqP-RbnlcWdqhqulIdctVHBxout-9dsO90O4taT2EQRudP52x32oUzfKnP-69lyokOcYNLij2ysrzkmOdbTeXZtMuCb_ZhoAbWeyFqZKAXm_XNuwfMX0FxHsQkv7ROeVO2V5sstQi5wBGcWMjq0AyAaeFdTJk2GP9pr_FdSX', tag: { label: 'HOT', type: 'hot' as const } },
    { id: '3', name: 'Whole Pimento Berries', description: 'Sun-dried Caribbean Spice', price: 8.00, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAi0zarItdm3xEpWvHIKZwla1jz5uUgqSJ5Tz60ehbLOA4nbG4AZY-iFe2D9q4N7qRQeLhtk37sV7DbpHmKog5tz8RS8wmdqJfRFaH9LFsynUbvudnEwmKLdgPaekO99ouegq3Eoin8VYt_l7QZ2wUGbATxphklqbe_PIm1CL0IGdRTnXUfAlRBAGReZ-P0IpANu3QcNBj47d3bezY1ga_T1p-FlmL_ZEuGzv9p2W3lbPa7PzIGKUmI_ogBu7Wjbs6_x0f-NuQlmQ8W' },
    { id: '4', name: 'Zomi Palm Oil', description: 'Traditional Accra Pressing', price: 18.25, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDETzrEf26nuz131BB89O-WZOZQj5GVoHC9VUZ7MJ7j4AvG3qvX3pntuDiigcQrb5mNRuzgJaIb9_3fO0lVS_yU1S9jHWLAndKoHraOLn_u2y14ZXc82ZtMzpWTiKhyRWm_xbDmHx8ECbaoToSTSKHXO1UXzHwmktv6mnQ0dWC5tTkY2nYpBC-d9GtjbWQCb1P1HnrRKjRhR4PdQud-S-qZqgxHJM2yr0w7qr4GENrI_v3aESz--7Xc9iEIH39yv8svWXN2P2UJ-UtK', tag: { label: 'PURE', type: 'pure' as const } },
    { id: '5', name: 'Green Cooking Plantains', description: 'Per lb - Freshly Imported', price: 2.50, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHP-0SOGoAiti8RjF3ys9B3fih6af6aCK4F1TQ-MiHQPfKOcOTSpIGB-N1aYYBaj_DpGRuQkDnpnY00v-ImFL6n2gcnyk11_txLBQFiERLJl0X-U1ugZsmYuLkPaAmR2bvNsVb9N2ms1YxiyuRf999Hebne9jWNvACjhTN_g4JJtPx6Halu0QYF8W8hCnMiFxKW6Q6nat0YBygFtX6X03Hv8t8Bh7ZcTbSzi4uiyl2mlLhk4fEXRZ4bu963HQssh-Zpv23eqLQFZwI' },
    { id: '6', name: 'Dried Sorrel Petals', description: 'Hand-picked Hibiscus Sabdariffa', price: 9.00, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPP2vl8dTn9OYQTpWKdNLZFXUXgc2ztxZf0NaBAIDn0TkSbnVRmV1MON84u6los-eUAMdZcWut1zkbpEaMoY013nPoNFF_RvLX-DbVs_qiYF66LlRySu1qGtAg1j-gLx2yCWAlouU1_1KGgrna_cnC4QXGu0oVxGsUQxkyIL29AkJe7DN_BxE80fgTe0ZaHeoQJRk1Cohv6gt4kJMZpWqKzVgLjBb9_TWgeYVdfrkLLrhj3LDmwPuzbZU5aGx3RQzCBrfT0qlEqO0z', tag: { label: 'HERITAGE', type: 'heritage' as const } },
    { id: '7', name: 'Ground Egusi Seeds', description: 'Essential for Nigerian Soups', price: 14.00, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPCJE5xcZs9Erqdz9dWdeqWouommwn5acEthOky2R1MZncPKNqQZvS3fR8xzXmYiX5DrdG54T1aogPJotEVjJeGpQCmDNWerkd0YI2N0ecRzs3WBmIgB90xfP3o1Qge-MoMOR2Tw7sMPlSHyujFWzS39kVm24iEwQkD5Jb8SNyNjKjvvqloK15j_cec6RhUC1A5PjtJKIyno-IX82qh5ajKEaZ7_NIaGPstfXSi__ay_MreeqHRJXaYCQ1Gym7xLzpImbX9Ej0azy2' },
    { id: '8', name: 'Fresh Yuca (Cassava)', description: 'Whole root vegetables, per lb', price: 3.50, imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkSGeoGCZFsvFnkfeTLeNA33ouXNo1WiGo_fXJBw46a7BqfwT7D7D_e55TnDueZzqqvOHv-py7bHUkORT8L0K9hvWtATwxlsIkCyYX2CNKKR0CJrpMPtrUcVskuj-rC9GvsA-4_yUlJaQQUd-zFchDmrfDUQyMzTREWfAkg8JB2fhdx2jJq5jhW4Z1plNV8l6VigyKSSy0TXi_lb6AcO776N77VYdF0x6ZFeriZIAPvMFzarMt2CzRrSnf1B8zOaH6vaaGJCOquU-t', tag: { label: 'ORGANIC', type: 'organic' as const } },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Header />
      
      {/* The main content wrapper. We add padding-top to account for the fixed Header 
        and use the spacing provided in the source HTML for a clean layout.
      */}
      <main className="grow pt-22"> {/* Adjust based on actual header height */}
        <div className="container mx-auto px-6 py-12 max-w-432">
          
          <div className="flex flex-col lg:flex-row gap-x-12 gap-y-16">
            
            {/* 1. Sidebar / Filters */}
            <aside className="w-full lg:w-[320px] shrink-0">
              <div className="bg-surface-lowest p-8 rounded-3xl ghost-border shadow-ambient space-y-10">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[32px]">filter_alt</span>
                  <h2 className="font-display font-black text-2xl tracking-tighter">Refine Selection</h2>
                </div>

                <div className="space-y-8 font-body">
                  {/* Category Filter */}
                  <div>
                    <h3 className="font-display font-bold text-lg mb-4">Origins</h3>
                    <div className="space-y-3 text-sm text-on-surface">
                      {['West Africa', 'The Caribbean', 'East Africa'].map(origin => (
                        <label key={origin} className="flex items-center gap-3 cursor-pointer group">
                          <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary accent-primary" />
                          <span className="group-hover:text-primary transition-colors">{origin}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="w-full h-px bg-outline-variant/30"></div>

                  {/* Price Filter */}
                  <div>
                    <h3 className="font-display font-bold text-lg mb-4">Price Range</h3>
                    <div className="space-y-4">
                      <input type="range" min="0" max="100" defaultValue="50" className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary" />
                      <div className="flex justify-between text-xs font-bold text-on-background">
                        <span>$0.00</span>
                        <span>$100.00+</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Promo/Callout Box */}
                <div className="bg-primary p-6 rounded-2xl text-primary-foreground font-display">
                  <p className="text-xl font-black leading-tight mb-2">Support Heritage Farmers.</p>
                  <p className="text-sm text-white/80 font-body mb-4">10% of every sale goes directly to the Sustainable Farming Fund.</p>
                  <button className="text-sm font-bold underline underline-offset-4 flex items-center gap-1 group">
                    Learn more <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* 2. Main Product Content */}
            <section className="grow">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                <div>
                  <h1 className="text-6xl font-display font-black tracking-tighter leading-none mb-3">The Market <span className="text-primary italic font-medium">Shelf.</span></h1>
                  <p className="font-body text-on-surface">Showing <span className="font-bold">8</span> authentic ingredients.</p>
                </div>
                
                {/* Custom Styled Select (fixing font issues) */}
                <div className="flex items-center gap-3 font-body text-sm bg-surface-lowest p-3 rounded-full ghost-border">
                  <span className="text-on-surface">Sort by:</span>
                  <select className="bg-transparent border-none rounded-lg font-bold text-on-background cursor-pointer focus:ring-0 appearance-none pr-8 relative font-display text-[15px]">
                    <option>Featured Selection</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>New Arrivals</option>
                  </select>
                  <span className="material-symbols-outlined text-outline-variant/60 -ml-7 pointer-events-none">expand_more</span>
                </div>
              </div>

              {/* Corrected Product Grid Spacing/Alignment */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-16 pt-8 border-t border-outline-variant/30 flex justify-center items-center gap-3">
                 <button className="w-12 h-12 rounded-full ghost-border flex items-center justify-center text-outline-variant hover:border-primary hover:text-primary transition-colors"><span className="material-symbols-outlined text-[24px]">arrow_back</span></button>
                 <button className="w-12 h-12 rounded-full bg-primary text-white font-bold font-display text-lg">1</button>
                 <button className="w-12 h-12 rounded-full ghost-border flex items-center justify-center font-bold text-on-background hover:bg-surface-variant transition-colors text-lg">2</button>
                 <button className="w-12 h-12 rounded-full ghost-border flex items-center justify-center font-bold text-on-background hover:bg-surface-variant transition-colors text-lg">3</button>
                 <button className="w-12 h-12 rounded-full ghost-border flex items-center justify-center text-outline-variant hover:border-primary hover:text-primary transition-colors"><span className="material-symbols-outlined text-[24px]">arrow_forward</span></button>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}