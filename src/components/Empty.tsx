import { Link } from 'react-router-dom'
export default function Empty({ title, text, to, cta }: { title: string; text: string; to?: string; cta?: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-sand p-8 text-center">
      <h2 className="text-xl">{title}</h2><p className="mx-auto mt-2 max-w-md text-brown/70">{text}</p>
      {to && <Link to={to} className="btn btn-primary mt-5">{cta}</Link>}
    </div>
  )
}
