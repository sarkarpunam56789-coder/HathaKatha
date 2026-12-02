import ProductCard from '../components/ProductCard'
import Empty from '../components/Empty'
import { useStore } from '../hooks/useStore'
export default function Saved() {
  const { products, favs } = useStore(); const list = products.filter(p => favs.includes(p.id))
  return (<div><h1 className="text-3xl">Saved crafts</h1><p className="mt-1 text-brown/70">Saved on this device only.</p>
    <div className="mt-6">{list.length ? <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">{list.map(p => <ProductCard key={p.id} p={p} />)}</div> : <Empty title="Nothing saved yet" text="Tap the heart on any craft to keep it here." to="/explore" cta="Discover crafts" />}</div></div>)
}
