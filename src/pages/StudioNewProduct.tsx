import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Field from '../components/Field'
import Empty from '../components/Empty'
import { useStore } from '../hooks/useStore'
import categories from '../data/categories.json'
import { resizeImage } from '../utils/image'
export default function StudioNewProduct() {
  const { profile, addProduct } = useStore(); const nav = useNavigate()
  const [f, setF] = useState({ name: '', category: profile?.category ?? '', price: '', materials: '', story: '' })
  const [img, setImg] = useState<string>(), [err, setErr] = useState<Record<string, string>>({})
  if (!profile) return <Empty title="Create your profile first" text="Buyers need to know who made the product." to="/studio/profile" cta="Create profile" />
  const photo = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    try { setImg(await resizeImage(file)); setErr(x => ({ ...x, photo: '' })) } catch (ex) { setErr(x => ({ ...x, photo: (ex as Error).message })) }
  }
  const submit = (e: FormEvent) => {
    e.preventDefault(); const x: Record<string, string> = {}
    if (!f.name.trim()) x.name = 'Please give your product a name.'
    if (!f.category) x.category = 'Please choose a craft.'
    if (!(Number(f.price) > 0)) x.price = 'Enter a price in rupees, for example 1500.'
    if (f.story.trim().length < 10) x.story = 'Describe your product in a sentence or two.'
    setErr(x); if (Object.keys(x).length) return
    const c = categories.find(k => k.id === f.category)!
    addProduct({ id: 'u' + Date.now(), name: f.name.trim(), price: Number(f.price), artisanId: 'me', category: f.category, art: c.art, colors: c.colors, materials: f.materials.trim() || 'Handmade', story: f.story.trim(), available: true, image: img })
    nav('/studio/products')
  }
  return (
    <form onSubmit={submit} noValidate className="max-w-xl">
      <h2 className="text-2xl">Add a product</h2>
      <Field id="ph" label="Product photo" hint="Tap to choose a photo. It stays on this device in the demo." error={err.photo}>
        <input id="ph" type="file" accept="image/*" className="input pt-2.5" onChange={photo} />
        {img && <img src={img} alt="Preview of your product" className="mt-3 h-40 rounded-xl object-cover" />}
      </Field>
      <Field id="pn" label="Product name" error={err.name}><input id="pn" className="input" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></Field>
      <Field id="pc" label="Craft" error={err.category}><select id="pc" className="input" value={f.category} onChange={e => setF({ ...f, category: e.target.value })}><option value="">Choose a craft</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
      <Field id="pp" label="Price (₹)" error={err.price}><input id="pp" inputMode="numeric" className="input" value={f.price} onChange={e => setF({ ...f, price: e.target.value.replace(/\D/g, '') })} /></Field>
      <Field id="pm" label="Materials (optional)"><input id="pm" className="input" placeholder="Eri silk, cotton…" value={f.materials} onChange={e => setF({ ...f, materials: e.target.value })} /></Field>
      <Field id="ps" label="Description and story" hint="Typing only for now. Voice input is planned." error={err.story}><textarea id="ps" className="input" value={f.story} onChange={e => setF({ ...f, story: e.target.value })} /></Field>
      <button className="btn btn-clay w-full sm:w-auto">Publish product</button>
    </form>
  )
}
