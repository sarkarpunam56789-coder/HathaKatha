import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import productsRaw from '../data/products.json'
import artisansRaw from '../data/artisans.json'
import type { Artisan, Enquiry, Product } from '../types'

const seedProducts = productsRaw as unknown as Product[]
export const seedArtisans = artisansRaw as Artisan[]

function useLS<T>(key: string, init: T) {
  const [v, set] = useState<T>(() => { try { const r = localStorage.getItem(key); return r ? (JSON.parse(r) as T) : init } catch { return init } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage full or blocked */ } }, [key, v])
  return [v, set] as const
}

type Store = {
  products: Product[]; mine: Product[]; favs: string[]; enquiries: Enquiry[]; profile: Artisan | null
  toggleFav: (id: string) => void; saveProfile: (a: Artisan) => void
  addProduct: (p: Product) => void; patchProduct: (id: string, p: Partial<Product>) => void; removeProduct: (id: string) => void
  addEnquiry: (e: Enquiry) => void; markReplied: (id: string) => void
  artisanById: (id: string) => Artisan | undefined; productById: (id: string) => Product | undefined
}
const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favs, setFavs] = useLS<string[]>('hk.favs', [])
  const [mine, setMine] = useLS<Product[]>('hk.products', [])
  const [enquiries, setEnq] = useLS<Enquiry[]>('hk.enquiries', [])
  const [profile, setProfile] = useLS<Artisan | null>('hk.profile', null)
  const products = [...mine, ...seedProducts]
  const value: Store = {
    products, mine, favs, enquiries, profile,
    toggleFav: id => setFavs(f => (f.includes(id) ? f.filter(x => x !== id) : [...f, id])),
    saveProfile: setProfile,
    addProduct: p => setMine(m => [p, ...m]),
    patchProduct: (id, p) => setMine(m => m.map(x => (x.id === id ? { ...x, ...p } : x))),
    removeProduct: id => { setMine(m => m.filter(x => x.id !== id)); setFavs(f => f.filter(x => x !== id)) },
    addEnquiry: e => setEnq(l => [e, ...l]),
    markReplied: id => setEnq(l => l.map(e => (e.id === id ? { ...e, replied: true } : e))),
    artisanById: id => (id === 'me' ? profile ?? undefined : seedArtisans.find(a => a.id === id)),
    productById: id => products.find(p => p.id === id),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export function useStore() { const c = useContext(Ctx); if (!c) throw new Error('useStore outside StoreProvider'); return c }
