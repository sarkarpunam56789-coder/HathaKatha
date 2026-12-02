import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductImage from './ProductImage'
import { useStore } from '../hooks/useStore'
import { formatPrice } from '../utils/format'
import type { Product } from '../types'
export default function ProductCard({ p }: { p: Product }) {
  const { artisanById, favs, toggleFav } = useStore()
  const a = artisanById(p.artisanId), fav = favs.includes(p.id)
  return (
    <article className="group relative">
      <Link to={`/product/${p.id}`} className="block">
        <ProductImage p={p} className="rounded-2xl transition group-hover:shadow-lg" />
        <h3 className="mt-3 text-lg leading-snug group-hover:underline">{p.name}</h3>
      </Link>
      <p className="text-sm text-brown/70">{a ? `${a.name}, ${a.location}` : 'Your studio'}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="font-semibold text-terracotta-700">{formatPrice(p.price)}</span>
        {!p.available && <span className="tag">Currently unavailable</span>}
      </div>
      <button onClick={() => toggleFav(p.id)} aria-pressed={fav} aria-label={fav ? `Remove ${p.name} from saved` : `Save ${p.name}`} className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-ivory/95 shadow">
        <Heart size={20} className={fav ? 'fill-terracotta text-terracotta' : ''} />
      </button>
    </article>
  )
}
