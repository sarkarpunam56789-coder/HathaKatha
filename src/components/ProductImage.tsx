import Art from './Art'
import type { Product } from '../types'
export default function ProductImage({ p, className = '' }: { p: Pick<Product, 'name' | 'art' | 'colors' | 'image'>; className?: string }) {
  return (
    <div className={`aspect-[4/5] overflow-hidden bg-sand ${className}`}>
      {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" /> : <div role="img" aria-label={`${p.name} (illustrative placeholder)`} className="h-full"><Art kind={p.art} colors={p.colors} /></div>}
    </div>
  )
}
