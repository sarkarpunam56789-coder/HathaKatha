import { Link } from 'react-router-dom'
import Art from '../components/Art'
import ProductCard from '../components/ProductCard'
import { useStore, seedArtisans } from '../hooks/useStore'
import categories from '../data/categories.json'
import Avatar from '../components/Avatar'
import { bundledImage } from '../utils/images'
const Pic = ({ src, alt, children }: { src?: string; alt: string; children: React.ReactNode }) => (src ? <img src={src} alt={alt} className="h-full w-full object-cover" /> : <>{children}</>)
export default function Home() {
  const { products } = useStore()
  const hero = bundledImage('site', 'hero'), hero2 = bundledImage('site', 'hero-2')
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-5xl leading-tight md:text-6xl">Every hand has a story.</h1>
          <p className="mt-4 max-w-md text-lg text-brown/80">HaathKatha is a digital home for India’s traditional artisans. Discover handmade crafts, read the stories behind them and get in touch with the makers.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row"><Link to="/explore" className="btn btn-primary">Discover crafts</Link><Link to="/studio/profile" className="btn btn-ghost">I’m an artisan</Link></div>
        </div>
        <div className="relative mx-auto h-72 w-full max-w-md md:h-96">
          <div className="absolute left-0 top-0 h-full w-4/5 overflow-hidden rounded-t-[999px] rounded-b-3xl"><Pic src={hero} alt="Featured handmade craft"><Art kind="weave" colors={['#C9A24A', '#8E3B2F', '#2F4A6B']} /></Pic></div>
          <div className="absolute -bottom-2 right-0 h-36 w-36 overflow-hidden rounded-3xl border-4 border-ivory shadow-lg"><Pic src={hero2} alt="Close-up of a handmade craft"><Art kind="pot" colors={['#C47755', '#9E5A3C', '#EADFCB']} /></Pic></div>
        </div>
      </section>
      <section aria-labelledby="f"><div className="mb-5 flex items-baseline justify-between"><h2 id="f" className="text-2xl">Featured creations</h2><Link to="/explore" className="font-semibold text-matcha-700 underline">See all</Link></div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{products.filter(p => p.available).slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}</div></section>
      <section aria-labelledby="c"><h2 id="c" className="mb-5 text-2xl">Browse by craft</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">{categories.map(c => <Link key={c.id} to={`/explore?category=${c.id}`} className="rounded-2xl border-2 border-sand bg-white p-4 text-center font-semibold transition hover:border-matcha">{c.name}</Link>)}</div></section>
      <section aria-labelledby="a"><h2 id="a" className="mb-5 text-2xl">Artisans to meet <span className="tag align-middle">Demo profiles</span></h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{seedArtisans.map(a => <Link key={a.id} to={`/artisan/${a.id}`} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm transition hover:shadow-md"><Avatar a={a} className="h-14 w-14 text-lg" /><span><b className="block font-serif text-lg">{a.name}</b><span className="text-sm text-brown/70">{a.location}</span><span className="mt-1 block text-sm">{a.speciality}</span></span></Link>)}</div></section>
    </div>
  )
}
