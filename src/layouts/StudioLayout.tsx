import { NavLink, Outlet } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
export default function StudioLayout() {
  const { mine, enquiries } = useStore(); const open = enquiries.filter(e => !e.replied).length
  const items = [['/studio/profile', 'My profile'], ['/studio/products', `My products (${mine.length})`], ['/studio/products/new', 'Add a product'], ['/studio/enquiries', `Enquiries${open ? ` (${open} new)` : ''}`]]
  return (
    <div>
      <h1 className="text-3xl">Artisan studio</h1>
      <nav aria-label="Studio" className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2">
        {items.map(([to, label]) => <NavLink key={to} end to={to} className={({ isActive }) => `chip flex shrink-0 items-center ${isActive ? 'border-matcha-700 bg-matcha-700 text-white' : ''}`}>{label}</NavLink>)}
      </nav>
      <div className="mt-6"><Outlet /></div>
    </div>
  )
}
