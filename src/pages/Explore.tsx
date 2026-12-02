import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import Empty from '../components/Empty'
import { useStore, seedArtisans } from '../hooks/useStore'
import categories from '../data/categories.json'
const regions = [...new Set(seedArtisans.map(a => a.region))]
export default function Explore() {
  const { products, artisanById } = useStore(); const [sp, setSp] = useSearchParams()
  const q = sp.get('q') ?? '', cat = sp.get('category') ?? '', reg = sp.get('region') ?? '', avail = sp.get('available') === '1', sort = sp.get('sort') ?? ''
  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }) }
  const list = useMemo(() => {
    const r = products.filter(p => {
      const a = artisanById(p.artisanId)
      return (!cat || p.category === cat) && (!reg || a?.region === reg) && (!avail || p.available) &&
        (!q || `${p.name} ${p.materials} ${a?.name ?? ''} ${a?.location ?? ''}`.toLowerCase().includes(q.toLowerCase()))
    })
    return sort === 'low' ? [...r].sort((x, y) => x.price - y.price) : sort === 'high' ? [...r].sort((x, y) => y.price - x.price) : r
  }, [products, artisanById, q, cat, reg, avail, sort])
  return (
    <div>
      <h1 className="text-3xl">Explore crafts</h1>
      <div className="relative mt-5 max-w-xl"><label htmlFor="q" className="sr-only">Search crafts, materials or places</label><Search className="absolute left-4 top-3.5 text-brown/60" size={20} /><input id="q" type="search" className="input pl-12" placeholder="Search silk, pottery, Assam…" value={q} onChange={e => set('q', e.target.value)} /></div>
      <fieldset className="mt-5"><legend className="mb-2 font-semibold">Craft</legend><div className="flex flex-wrap gap-2">{categories.map(c => <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => set('category', cat === c.id ? '' : c.id)}>{c.name}</button>)}</div></fieldset>
      <fieldset className="mt-4"><legend className="mb-2 font-semibold">Region</legend><div className="flex flex-wrap gap-2">{regions.map(r => <button key={r} className="chip" aria-pressed={reg === r} onClick={() => set('region', reg === r ? '' : r)}>{r}</button>)}</div></fieldset>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <label className="flex min-h-[44px] items-center gap-2"><input type="checkbox" className="h-5 w-5 accent-matcha-700" checked={avail} onChange={e => set('available', e.target.checked ? '1' : '')} />Available now</label>
        <label className="flex items-center gap-2">Sort<select className="input !min-h-[44px] !w-auto" value={sort} onChange={e => set('sort', e.target.value)}><option value="">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        {(q || cat || reg || avail || sort) && <button className="font-semibold text-matcha-700 underline" onClick={() => setSp({}, { replace: true })}>Clear filters</button>}
      </div>
      <p className="mt-6 text-brown/70" aria-live="polite">{list.length} {list.length === 1 ? 'craft' : 'crafts'} found</p>
      <div className="mt-4">{list.length ? <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">{list.map(p => <ProductCard key={p.id} p={p} />)}</div> : <Empty title="No crafts match yet" text="Try removing a filter or searching a different word." />}</div>
    </div>
  )
}
