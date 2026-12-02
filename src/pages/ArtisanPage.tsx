import { useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Empty from '../components/Empty'
import { useStore } from '../hooks/useStore'
import { initials } from '../utils/format'
export default function ArtisanPage() {
  const { id = '' } = useParams(); const { artisanById, products } = useStore(); const a = artisanById(id)
  if (!a) return <Empty title="Artisan not found" text="This profile doesn’t exist." to="/explore" cta="Explore crafts" />
  const mine = products.filter(p => p.artisanId === id)
  return (
    <div>
      <div className="flex flex-col items-center gap-5 text-center md:flex-row md:items-start md:text-left">
        <span className="grid h-32 w-32 shrink-0 place-items-center rounded-full bg-sand font-serif text-4xl">{initials(a.name)}</span>
        <div><h1 className="text-4xl">{a.name}</h1><p className="text-brown/70">{a.location}</p><p className="mt-2"><span className="tag">{a.speciality}</span> {id !== 'me' && <span className="tag">Demo profile</span>}</p>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed">{a.story}</p></div>
      </div>
      <h2 className="mb-5 mt-12 text-2xl">Handmade collection</h2>
      {mine.length ? <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">{mine.map(p => <ProductCard key={p.id} p={p} />)}</div> : <Empty title="No products yet" text="Products will appear here once they are added." />}
    </div>
  )
}
