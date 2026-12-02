import Empty from '../components/Empty'
import { useStore } from '../hooks/useStore'
export default function StudioEnquiries() {
  const { enquiries, markReplied } = useStore()
  if (!enquiries.length) return <Empty title="No enquiries yet" text="Enquiries sent from any product page on this device will appear here." to="/explore" cta="Try sending one" />
  return (
    <div><p className="mb-4 text-brown/70">Demo: every enquiry made on this device shows here. A live version would show only enquiries about your products.</p>
      <ul className="grid gap-4">{enquiries.map(e => (
        <li key={e.id} className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg">{e.productName}</h3><span className="tag">{e.replied ? 'Replied' : 'New'}</span></div>
          <p className="mt-1 text-sm text-brown/70">{e.name} · {e.contact} · {new Date(e.date).toLocaleDateString('en-IN')}</p>
          <p className="mt-2">{e.message}</p>
          {!e.replied && <button className="btn btn-ghost mt-3" onClick={() => markReplied(e.id)}>Mark as replied</button>}
        </li>))}</ul></div>
  )
}
