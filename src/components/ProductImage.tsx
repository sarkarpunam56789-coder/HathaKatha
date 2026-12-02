import Art from './Art'
import { bundledImage } from '../utils/images'
import type { Product } from '../types'
export default function ProductImage({ p, className = '' }: { p: Pick<Product, 'id' | 'name' | 'art' | 'colors' | 'image'>; className?: string }) {
  const src = p.image ?? bundledImage('products', p.id)
  return (
    <div className={`aspect-[4/5] overflow-hidden bg-sand ${className}`}>
      {src ? <img src={src} alt={p.name} loading="lazy" className="h-full w-full object-cover" /> : <div role="img" aria-label={`${p.name} (illustrative placeholder)`} className="h-full"><Art kind={p.art} colors={p.colors} /></div>}
    </div>
  )
}
