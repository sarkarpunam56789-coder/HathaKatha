import { useState } from 'react'
import ProductImage from './ProductImage'
import { galleryFor } from '../utils/images'
import type { Product } from '../types'
export default function Gallery({ p }: { p: Product }) {
  const shots = [...(p.image ? [p.image] : []), ...galleryFor(p.id)]
  const [i, setI] = useState(0)
  const cur = shots.length ? shots[Math.min(i, shots.length - 1)] : undefined
  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <ProductImage p={{ ...p, image: cur }} className="rounded-3xl" />
      {shots.length > 1 && <div className="mt-3 flex gap-2">{shots.map((s, n) => (
        <button key={s} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} aria-current={n === i} className={`overflow-hidden rounded-xl border-2 ${n === i ? 'border-matcha-700' : 'border-transparent'}`}><img src={s} alt="" className="h-16 w-14 object-cover" /></button>))}</div>}
    </div>
  )
}
