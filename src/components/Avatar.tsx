import { bundledImage } from '../utils/images'
import { initials } from '../utils/format'
import type { Artisan } from '../types'
/** Real portrait if one exists (uploaded or src/assets/images/artisans/<id>.jpg), otherwise a plain monogram. */
export default function Avatar({ a, className = '' }: { a: Artisan; className?: string }) {
  const src = a.image ?? bundledImage('artisans', a.id)
  return src
    ? <img src={src} alt={`Portrait of ${a.name}`} loading="lazy" className={`shrink-0 rounded-full bg-sand object-cover ${className}`} />
    : <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-sand font-serif ${className}`}>{initials(a.name)}</span>
}
