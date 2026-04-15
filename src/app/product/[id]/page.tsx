import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

// Removed the async params requirement for the static theme
export default function ProductDetailPage() {
  
  // Hardcoded product data
  const product = {
    name: "Authentic Nigerian Gari (Ijebu)",
    description: "Extra-fine, sharp, and perfectly fermented. The gold standard of Ijebu heritage, processed through generations of tradition.",
    price: 14.50,
    weight: "2kg Bag",
    stock: "In Stock",
    shipsFrom: "London, UK",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAi0zarItdm3xEpWvHIKZwla1jz5uUgqSJ5Tz60ehbLOA4nbG4AZY-iFe2D9q4N7qRQeLhtk37sV7DbpHmKog5tz8RS8wmdqJfRFaH9LFsynUbvudnEwmKLdgPaekO99ouegq3Eoin8VYt_l7QZ2wUGbATxphklqbe_PIm1CL0IGdRTnXUfAlRBAGReZ-P0IpANu3QcNBj47d3bezY1ga_T1p-FlmL_ZEuGzv9p2W3lbPa7PzIGKUmI_ogBu7Wjbs6_x0f-NuQlmQ8W", 
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAQKweM5_i6w017DnI5kyCOojOaqULeA7GTIcaRKCrU5b60umc4s4aoN_2ev02VD7ot-yFo6IGxTfB9pGKtlRCK6eyhtesEpWZQWiIh1ZVfdoRlhbL917dpOpfjJZlFCFgbTbOqKblvapXEu6Yi3CFd_v7Ctct_F7N08s7Bq3l4uI0qySZYPIGTxGiX3ogZEZmABbzbcxlTzDQvbjLVKyCchFEvwu2Kl4JcNp_t8kYZnw2d6fvJjNW0IfmKsR2YaJyacziRAcqwUFDh", 
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDETzrEf26nuz131BB89O-WZOZQj5GVoHC9VUZ7MJ7j4AvG3qvX3pntuDiigcQrb5mNRuzgJaIb9_3fO0lVS_yU1S9jHWLAndKoHraOLn_u2y14ZXc82ZtMzpWTiKhyRWm_xbDmHx8ECbaoToSTSKHXO1UXzHwmktv6mnQ0dWC5tTkY2nYpBC-d9GtjbWQCb1P1HnrRKjRhR4PdQud-S-qZqgxHJM2yr0w7qr4GENrI_v3aESz--7Xc9iEIH39yv8svWXN2P2UJ-UtK", 
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHP-0SOGoAiti8RjF3ys9B3fih6af6aCK4F1TQ-MiHQPfKOcOTSpIGB-N1aYYBaj_DpGRuQkDnpnY00v-ImFL6n2gcnyk11_txLBQFiERLJl0X-U1ugZsmYuLkPaAmR2bvNsVb9N2ms1YxiyuRf999Hebne9jWNvACjhTN_g4JJtPx6Halu0QYF8W8hCnMiFxKW6Q6nat0YBygFtX6X03Hv8t8Bh7ZcTbSzi4uiyl2mlLhk4fEXRZ4bu963HQssh-Zpv23eqLQFZwI", 
    ]
  };

  // Hardcoded pairings
  const staticPairings = [
    { id: "101", name: "Zomi Palm Oil", description: "Traditional Pressing", price: 8.50, imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDETzrEf26nuz131BB89O-WZOZQj5GVoHC9VUZ7MJ7j4AvG3qvX3pntuDiigcQrb5mNRuzgJaIb9_3fO0lVS_yU1S9jHWLAndKoHraOLn_u2y14ZXc82ZtMzpWTiKhyRWm_xbDmHx8ECbaoToSTSKHXO1UXzHwmktv6mnQ0dWC5tTkY2nYpBC-d9GtjbWQCb1P1HnrRKjRhR4PdQud-S-qZqgxHJM2yr0w7qr4GENrI_v3aESz--7Xc9iEIH39yv8svWXN2P2UJ-UtK" },
    { id: "102", name: "Snack Mix (Nut & Coconut)", description: "Roasted Selection", price: 5.00, imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPCJE5xcZs9Erqdz9dWdeqWouommwn5acEthOky2R1MZncPKNqQZvS3fR8xzXmYiX5DrdG54T1aogPJotEVjJeGpQCmDNWerkd0YI2N0ecRzs3WBmIgB90xfP3o1Qge-MoMOR2Tw7sMPlSHyujFWzS39kVm24iEwQkD5Jb8SNyNjKjvvqloK15j_cec6RhUC1A5PjtJKIyno-IX82qh5ajKEaZ7_NIaGPstfXSi__ay_MreeqHRJXaYCQ1Gym7xLzpImbX9Ej0azy2" },
    { id: "103", name: "Smoked Catfish Fillets", description: "Wood-fired curing", price: 12.00, imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkSGeoGCZFsvFnkfeTLeNA33ouXNo1WiGo_fXJBw46a7BqfwT7D7D_e55TnDueZzqqvOHv-py7bHUkORT8L0K9hvWtATwxlsIkCyYX2CNKKR0CJrpMPtrUcVskuj-rC9GvsA-4_yUlJaQQUd-zFchDmrfDUQyMzTREWfAkg8JB2fhdx2jJq5jhW4Z1plNV8l6VigyKSSy0TXi_lb6AcO776N77VYdF0x6ZFeriZIAPvMFzarMt2CzRrSnf1B8zOaH6vaaGJCOquU-t" },
    { id: "104", name: "Fresh Ata Rodo (1lb)", description: "Scotch Bonnet", price: 3.50, imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeC5LFmSbhqKiolNwn84Zi24pXn2LA0WsNAMyyOLL-vNtJezdgOHybvr8NSVB81wRSs0RuIZBJBXx-McjEJQ9q4d4nfzDbaw0xVlGBOqP-RbnlcWdqhqulIdctVHBxout-9dsO90O4taT2EQRudP52x32oUzfKnP-69lyokOcYNLij2ysrzkmOdbTeXZtMuCb_ZhoAbWeyFqZKAXm_XNuwfMX0FxHsQkv7ROeVO2V5sstQi5wBGcWMjq0AyAaeFdTJk2GP9pr_FdSX" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Header />
      
      <main className="grow pt-30 pb-24">
        <div className="container mx-auto px-6 max-w-350">
          
          {/* Top Section: Gallery & Buy Box */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            
            {/* Left: Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-4/3 rounded-3xl overflow-hidden bg-surface shadow-ambient relative">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.slice(1).map((img: string, idx: number) => (
                  <div key={idx} className="aspect-4/3 rounded-2xl overflow-hidden bg-surface cursor-pointer hover:opacity-80 transition-opacity">
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-tertiary-container text-white text-[10px] font-black font-display uppercase tracking-wider rounded-full">Heritage Selection</span>
                <div className="flex items-center gap-1 text-secondary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                  <span className="text-on-surface text-xs font-body font-bold ml-2">(128 reviews)</span>
                </div>
              </div>

              <h1 className="text-5xl font-display font-black tracking-tight leading-[1.1] mb-6">{product.name}</h1>
              <p className="text-on-surface font-body text-lg leading-relaxed mb-10">{product.description}</p>

              <div className="flex items-end gap-4 mb-8">
                <span className="text-4xl font-display font-black text-primary">£{product.price.toFixed(2)}</span>
                <span className="text-on-surface font-body mb-1">/ {product.weight}</span>
                <div className="ml-auto text-right font-body text-sm">
                  <p className="text-primary font-bold flex items-center justify-end gap-1">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span> {product.stock}
                  </p>
                  <p className="text-on-surface text-xs mt-1">Ships from {product.shipsFrom}</p>
                </div>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center justify-between bg-surface-lowest ghost-border rounded-xl px-4 py-3">
                  <button className="text-on-surface hover:text-primary transition-colors"><span className="material-symbols-outlined">remove</span></button>
                  <span className="font-display font-bold">1</span>
                  <button className="text-on-surface hover:text-primary transition-colors"><span className="material-symbols-outlined">add</span></button>
                </div>
                
                <div className="bg-surface-lowest ghost-border rounded-xl px-4 py-3 relative flex items-center">
                  <select className="bg-transparent border-none w-full font-body font-bold text-sm focus:ring-0 appearance-none cursor-pointer pr-8 z-10">
                    <option>2kg - Standard (£14.50)</option>
                    <option>5kg - Bulk (£32.00)</option>
                  </select>
                  <span className="absolute right-4 text-xs font-bold text-on-surface/50 font-display tracking-wider pointer-events-none">WEIGHT PREFERENCE</span>
                  <span className="material-symbols-outlined absolute right-4 text-on-surface pointer-events-none z-0 hidden">expand_more</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <button className="bg-primary text-white font-display font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-container transition-colors shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined">shopping_basket</span> Add to Basket
                </button>
                <button className="bg-secondary text-secondary-foreground font-display font-bold py-4 rounded-xl hover:brightness-105 transition-all">
                  Buy Now
                </button>
              </div>

              <div className="flex flex-wrap gap-6 border-t ghost-border-b pt-6 font-body text-xs text-on-surface font-bold">
                <div className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[18px]">eco</span> Eco-Friendly Packaging</div>
                <div className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[18px]">local_shipping</span> Next Day Delivery</div>
              </div>
            </div>
          </div>

          {/* Middle Section: Editorial Story */}
          <div className="bg-surface-lowest ghost-border rounded-[2.5rem] p-8 lg:p-16 flex flex-col lg:flex-row gap-16 items-center shadow-ambient mb-24 relative overflow-hidden">
             {/* Adinkra Watermark */}
             <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
             
             <div className="w-full lg:w-1/2 relative z-10">
               <div className="aspect-square rounded-4xl overflow-hidden relative shadow-2xl">
                 <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPP2vl8dTn9OYQTpWKdNLZFXUXgc2ztxZf0NaBAIDn0TkSbnVRmV1MON84u6los-eUAMdZcWut1zkbpEaMoY013nPoNFF_RvLX-DbVs_qiYF66LlRySu1qGtAg1j-gLx2yCWAlouU1_1KGgrna_cnC4QXGu0oVxGsUQxkyIL29AkJe7DN_BxE80fgTe0ZaHeoQJRk1Cohv6gt4kJMZpWqKzVgLjBb9_TWgeYVdfrkLLrhj3LDmwPuzbZU5aGx3RQzCBrfT0qlEqO0z" alt="Fermentation Process" className="w-full h-full object-cover" />
               </div>
             </div>

             <div className="w-full lg:w-1/2 relative z-10">
               <h2 className="text-4xl font-display font-black leading-tight mb-6">The Art of the Three-Day Fermentation</h2>
               <div className="space-y-4 font-body text-on-surface leading-relaxed mb-10">
                 <p>Our Ijebu Gari isn't just a staple; it's a labor of time. Sourced from the mineral-rich soils of Ogun State, the cassava is harvested at peak maturity. It is then peeled, grated, and fermented for exactly 72 hours.</p>
                 <p>This critical window allows the natural starches to transform, developing that signature 'Ijebu' sharpness—a tart, crisp profile that enthusiasts across the globe seek out.</p>
                 <p>Finally, it is dry-fried in large iron pans over controlled wood fires, achieving a consistent, sand-like texture that remains crunchy even when soaked.</p>
               </div>

               <div className="grid grid-cols-3 gap-6 pt-8 border-t ghost-border-b">
                 <div>
                   <p className="text-3xl font-display font-black text-primary mb-1">100%</p>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface">PURE CASSAVA</p>
                 </div>
                 <div>
                   <p className="text-3xl font-display font-black text-primary mb-1">72h</p>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface">FERMENTATION</p>
                 </div>
                 <div>
                   <p className="text-3xl font-display font-black text-primary mb-1">0%</p>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface">ADDITIVES</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Update your Perfect Pairings map to use the static array: */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               {staticPairings.map((p) => (
                 <ProductCard 
                   key={p.id}
                   id={p.id} 
                   name={p.name} 
                   description={p.description} 
                   price={p.price} 
                   imageUrl={p.imageUrl} 
                 />
               ))}
            </div>
        

        </div>
      </main>

      <Footer />
    </div>
  );
}