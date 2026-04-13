import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  tag?: {
    label: string;
    type: 'heritage' | 'hot' | 'pure' | 'organic';
  } | null;
}

export default function ProductCard({ id, name, description, price, imageUrl, tag }: ProductCardProps) {
  const tagStyles = {
    heritage: 'bg-primary-container text-white',
    hot: 'bg-tertiary-container text-white',
    pure: 'bg-secondary text-secondary-foreground',
    organic: 'bg-secondary-fixed text-secondary-foreground'
  };

  return (
    <Link href={`/product/${id}`} className="group flex flex-col h-full cursor-pointer">
      <div className="aspect-4/5 rounded-2xl overflow-hidden bg-surface mb-4 relative">
        <img 
          src={imageUrl} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {tag && tag.label && (
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold font-display uppercase tracking-wider ${tagStyles[tag.type]}`}>
            {tag.label}
          </div>
        )}
      </div>
      
      <div className="grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-4 mb-1">
            <h4 className="font-display font-bold text-lg text-on-background leading-tight">{name}</h4>
            <p className="text-tertiary font-bold">${Number(price).toFixed(2)}</p>
          </div>
          <p className="text-on-surface text-xs font-body mb-4">{description}</p>
        </div>
        
        <button className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-container transition-colors pointer-events-none">
          <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
          Add to Cart
        </button>
      </div>
    </Link>
  );
}