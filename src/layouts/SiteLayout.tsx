import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Compass, Heart, Home, Store } from 'lucide-react'
import logo from '../assets/logo.svg'
import { useStore } from '../hooks/useStore'
const tabs = [{ to: '/', label: 'Home', icon: Home, end: true }, { to: '/explore', label: 'Explore', icon: Compass }, { to: '/saved', label: 'Saved', icon: Heart }, { to: '/studio/profile', label: 'For artisans', icon: Store }]
export default function SiteLayout() {
  const { favs } = useStore(); const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const cls = (a: boolean) => `rounded-lg px-3 py-2 font-medium ${a ? 'bg-matcha/15 text-matcha-700' : 'hover:bg-sand/50'}`
  return (
    <div className="flex min-h-screen flex-col pb-20 md:pb-0">
      <p className="bg-sand px-4 py-1.5 text-center text-sm">Demo site: sample artisans and products. Nothing is sent anywhere. Your data stays on this device.</p>
      <header className="sticky top-0 z-20 border-b border-sand bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2" aria-label="HaathKatha home"><img src={logo} alt="" className="h-9 w-9 object-contain" /><span className="font-serif text-2xl font-semibold">HaathKatha</span></Link>
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {tabs.map(t => <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => cls(isActive)}>{t.label}{t.to === '/saved' && favs.length > 0 && <span className="ml-1.5 rounded-full bg-terracotta-700 px-2 text-xs text-white">{favs.length}</span>}</NavLink>)}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8"><Outlet /></main>
      <footer className="hidden border-t border-sand py-8 text-center text-sm text-brown/70 md:block">HaathKatha. Every hand has a story. Prototype with demo content.</footer>
      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-20 flex border-t border-sand bg-white md:hidden">
        {tabs.map(t => <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => `flex min-h-[60px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${isActive ? 'text-matcha-700' : 'text-brown/70'}`}><t.icon size={22} />{t.label}</NavLink>)}
      </nav>
    </div>
  )
}
