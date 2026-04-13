import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { pool } from "@/lib/db";

export default async function MarketPage() {
  // Fetch live products from NeonDB
  const { rows: dbProducts } = await pool.query('SELECT * FROM products ORDER BY created_at DESC');

  // Map the SQL snake_case columns to our component props
  const products = dbProducts.map(p => ({
    id: p.id,
    name: p.name,
    description: p.description,
    price: parseFloat(p.price),
    imageUrl: p.main_image_url,
    tag: p.tag_label ? { label: p.tag_label, type: p.tag_type as any } : null
  }));

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Header />
      
      {/* The main content wrapper. Added padding-top to account for the fixed Header 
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