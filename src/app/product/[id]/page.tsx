import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { pool } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Await the params in Next.js 15+
  const resolvedParams = await params;
  const productId = resolvedParams.id;

  // Fetch the specific product from NeonDB
  const { rows } = await pool.query('SELECT * FROM products WHERE id = $1', [productId]);
  
  if (rows.length === 0) {
    notFound(); // Triggers the Next.js 404 page if UUID doesn't exist
  }

  const dbProduct = rows[0];

  const { rows: dbPairings } = await pool.query(
    'SELECT * FROM products WHERE id != $1 ORDER BY RANDOM() LIMIT 4',
    [productId]
  );

  const product = {
    name: dbProduct.name,
    description: dbProduct.description,
    price: parseFloat(dbProduct.price),
    weight: dbProduct.weight || "Standard",
    stock: dbProduct.stock_status || "In Stock",
    shipsFrom: dbProduct.ships_from || "Global HQ",
    images: dbProduct.gallery_urls && dbProduct.gallery_urls.length > 0 
      ? dbProduct.gallery_urls 
      : [dbProduct.main_image_url] // Fallback to main image if gallery is empty
  };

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

          {/* Perfect Pairings */}
          <div className="mb-24">
            <div className="flex justify-between items-end mb-8 border-b ghost-border-b pb-4">
              <div>
                <h3 className="text-3xl font-display font-black">Perfect Pairings</h3>
                <p className="font-body text-on-surface mt-2">Complete your heritage pantry with these curated essentials.</p>
              </div>
              <Link href="/market" className="font-body text-sm font-bold flex items-center gap-1 group hover:text-primary transition-colors">
                View Market <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               {dbPairings.map((p) => (
                 <ProductCard 
                   key={p.id}
                   id={p.id} 
                   name={p.name} 
                   description={p.description || "Curated Heritage Selection"} 
                   price={parseFloat(p.price)} 
                   imageUrl={p.main_image_url} 
                   tag={p.tag_label ? { label: p.tag_label, type: p.tag_type as any } : null}
                 />
               ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}