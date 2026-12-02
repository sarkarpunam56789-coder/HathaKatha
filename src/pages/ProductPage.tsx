import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Heart } from 'lucide-react'
import ProductImage from '../components/ProductImage'
import Field from '../components/Field'
import Empty from '../components/Empty'
import { useStore } from '../hooks/useStore'
import { formatPrice, isContact } from '../utils/format'
export default function ProductPage() {
  const { id = '' } = useParams(); const { productById, artisanById, favs, toggleFav, addEnquiry } = useStore()
  const p = productById(id)
  const [open, setOpen] = useState(false), [sent, setSent] = useState(false), [err, setErr] = useState<Record<string, string>>({})
  const [f, setF] = useState({ name: '', contact: '', message: '' })
  if (!p) return <Empty title="We couldn’t find that craft" text="It may have been removed." to="/explore" cta="Back to crafts" />
  const a = artisanById(p.artisanId), fav = favs.includes(p.id), first = a?.name.split(' ')[0] ?? 'the artisan'
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const x: Record<string, string> = {}
    if (!f.name.trim()) x.name = 'Please tell us your name.'
    if (!isContact(f.contact)) x.contact = 'Enter an email address or a phone number with at least 10 digits.'
    if (f.message.trim().length < 10) x.message = 'Please write at least a short sentence.'
    setErr(x); if (Object.keys(x).length) return
    addEnquiry({ id: 'e' + Date.now(), productId: p.id, productName: p.name, ...f, date: new Date().toISOString(), replied: false }); setSent(true)
  }
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <ProductImage p={p} className="rounded-3xl lg:sticky lg:top-24 lg:self-start" />
      <div>
        <div className="flex items-start justify-between gap-4"><h1 className="text-3xl md:text-4xl">{p.name}</h1><button onClick={() => toggleFav(p.id)} aria-pressed={fav} aria-label={fav ? 'Remove from saved' : 'Save this craft'} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-sand"><Heart className={fav ? 'fill-terracotta text-terracotta' : ''} /></button></div>
        <p className="mt-2 font-serif text-2xl text-terracotta-700">{formatPrice(p.price)}</p>
        <p className="mt-2"><span className="tag">{p.available ? 'Available' : 'Currently unavailable'}</span></p>
        {a && <Link to={`/artisan/${a.id}`} className="mt-5 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"><span className="grid h-12 w-12 place-items-center rounded-full bg-sand font-serif">{a.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span><b>Made by {a.name}</b><br /><span className="text-sm text-brown/70">{a.location}</span></span></Link>}
        <h2 className="mt-7 text-xl">The story</h2><p className="mt-1 font-serif leading-relaxed">{p.story}</p>
        <h2 className="mt-6 text-xl">Materials</h2><p className="mt-1 text-brown/80">{p.materials}</p>
        <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
          {sent ? <div role="status" className="flex gap-3"><CheckCircle2 className="shrink-0 text-matcha-700" /><p><b>Enquiry saved.</b> In this demo it is stored on your device and appears in the Artisan studio. A live version would send it to {first}.</p></div>
          : !open ? <button className="btn btn-clay w-full" onClick={() => setOpen(true)}>Enquire with {first}</button>
          : <form onSubmit={submit} noValidate><h2 className="mb-4 text-xl">Message {first}</h2>
            <Field id="n" label="Your name" error={err.name}><input id="n" className="input" value={f.name} aria-invalid={!!err.name} onChange={e => setF({ ...f, name: e.target.value })} /></Field>
            <Field id="c" label="Email or phone" hint="So the artisan can reply." error={err.contact}><input id="c" className="input" value={f.contact} aria-invalid={!!err.contact} onChange={e => setF({ ...f, contact: e.target.value })} /></Field>
            <Field id="m" label="Your message" error={err.message}><textarea id="m" className="input" placeholder={`Is the ${p.name} available? Can it be sent to my city?`} value={f.message} aria-invalid={!!err.message} onChange={e => setF({ ...f, message: e.target.value })} /></Field>
            <button className="btn btn-clay w-full">Send enquiry</button></form>}
        </div>
        <p className="mt-3 text-sm text-brown/70">Online payment is not available yet. Buying happens through the artisan after an enquiry.</p>
      </div>
    </div>
  )
}
