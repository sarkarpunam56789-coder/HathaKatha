import { Link } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import Empty from '../components/Empty'
import { useStore } from '../hooks/useStore'
import { formatPrice } from '../utils/format'
export default function StudioProducts() {
  const { mine, patchProduct, removeProduct } = useStore()
  if (!mine.length) return <Empty title="No products yet" text="Add your first product to show it to buyers." to="/studio/products/new" cta="Add a product" />
  return (
    <ul className="grid gap-4">
      {mine.map(p => (
        <li key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-3 shadow-sm">
          <ProductImage p={p} className="h-20 w-16 shrink-0 rounded-xl" />
          <div className="min-w-0 flex-1"><Link to={`/product/${p.id}`} className="font-serif text-lg underline">{p.name}</Link><p className="text-terracotta-700 font-semibold">{formatPrice(p.price)}</p></div>
          <button className="btn btn-ghost" aria-pressed={p.available} onClick={() => patchProduct(p.id, { available: !p.available })}>{p.available ? 'Mark unavailable' : 'Mark available'}</button>
          <button className="btn btn-ghost !border-terracotta-700 !text-terracotta-700" onClick={() => window.confirm(`Delete “${p.name}”?`) && removeProduct(p.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
