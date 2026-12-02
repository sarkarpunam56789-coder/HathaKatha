import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Field from '../components/Field'
import { useStore } from '../hooks/useStore'
import { resizeImage } from '../utils/image'
import categories from '../data/categories.json'
const regions = ['Assam', 'Gujarat', 'Tripura', 'Uttar Pradesh', 'Odisha', 'Rajasthan', 'West Bengal', 'Tamil Nadu', 'Other']
export default function StudioProfile() {
  const { profile, saveProfile } = useStore()
  const [f, setF] = useState({ name: profile?.name ?? '', location: profile?.location ?? '', region: profile?.region ?? '', category: profile?.category ?? '', speciality: profile?.speciality ?? '', story: profile?.story ?? '' })
  const [err, setErr] = useState<Record<string, string>>({}), [ok, setOk] = useState(false)
  const [image, setImage] = useState<string | undefined>(profile?.image)
  const photo = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    try { setImage(await resizeImage(file, 400)); setErr(x => ({ ...x, photo: '' })); setOk(false) } catch (ex) { setErr(x => ({ ...x, photo: (ex as Error).message })) }
  }
  const set = (k: string, v: string) => { setF({ ...f, [k]: v }); setOk(false) }
  const submit = (e: FormEvent) => {
    e.preventDefault(); const x: Record<string, string> = {}
    if (!f.name.trim()) x.name = 'Please enter your name.'
    if (!f.location.trim()) x.location = 'Please enter your village or town.'
    if (!f.region) x.region = 'Please choose your state.'
    if (!f.category) x.category = 'Please choose your main craft.'
    if (f.story.trim().length < 20) x.story = 'Tell us a little more about your craft (at least 20 characters).'
    setErr(x); if (Object.keys(x).length) return
    saveProfile({ id: 'me', ...f, image, name: f.name.trim(), speciality: f.speciality.trim() || categories.find(c => c.id === f.category)?.name + ' craft' }); setOk(true)
  }
  return (
    <form onSubmit={submit} noValidate className="max-w-xl">
      <h2 className="text-2xl">{profile ? 'Your profile' : 'Create your artisan profile'}</h2>
      <p className="mb-6 mt-1 text-brown/70">Buyers see this on your page. It takes about two minutes. It is saved on this device only.</p>
      <Field id="ph" label="Your photo (optional)" hint="A clear photo of you or your hands at work. In the demo it stays on this device." error={err.photo}>
        <input id="ph" type="file" accept="image/*" className="input pt-2.5" onChange={photo} />
        {image && <img src={image} alt="Preview of your photo" className="mt-3 h-24 w-24 rounded-full object-cover" />}
      </Field>
      <Field id="name" label="Your name" error={err.name}><input id="name" className="input" value={f.name} onChange={e => set('name', e.target.value)} /></Field>
      <Field id="loc" label="Village or town" hint="For example: Majuli, Assam" error={err.location}><input id="loc" className="input" value={f.location} onChange={e => set('location', e.target.value)} /></Field>
      <Field id="reg" label="State" error={err.region}><select id="reg" className="input" value={f.region} onChange={e => set('region', e.target.value)}><option value="">Choose a state</option>{regions.map(r => <option key={r}>{r}</option>)}</select></Field>
      <Field id="cat" label="Your main craft" error={err.category}><select id="cat" className="input" value={f.category} onChange={e => set('category', e.target.value)}><option value="">Choose a craft</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
      <Field id="sp" label="What you make (optional)" hint="For example: Hand-woven cotton gamusa"><input id="sp" className="input" value={f.speciality} onChange={e => set('speciality', e.target.value)} /></Field>
      <Field id="st" label="Your craft story" hint="Who taught you? What makes your work special?" error={err.story}><textarea id="st" className="input" value={f.story} onChange={e => set('story', e.target.value)} /></Field>
      <button className="btn btn-primary w-full sm:w-auto">{profile ? 'Save changes' : 'Create profile'}</button>
      {ok && <p role="status" className="mt-4 font-medium text-matcha-700">Profile saved. <Link className="underline" to="/studio/products/new">Add your first product</Link> or <Link className="underline" to="/artisan/me">view your public page</Link>.</p>}
    </form>
  )
}
