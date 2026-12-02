import type { ReactNode } from 'react'
/** Placeholder craft illustrations. Replace with real photography via the product "image" field. */
export default function Art({ kind, colors }: { kind: string; colors: string[] }) {
  const [a, b, d] = colors
  let o: ReactNode
  if (kind === 'weave') {
    const rows: ReactNode[] = []; const H = [9, 3, 11, 3, 6, 3, 11, 3]
    for (let y = 0, i = 0; y < 100; y += H[i % 8], i++) rows.push(<rect key={i} y={y} width="100" height={H[i % 8] + 0.5} fill={i % 4 === 1 ? d : i % 2 ? b : a} />)
    o = <>{rows}<g stroke="#fff" opacity=".14">{Array.from({ length: 44 }, (_, j) => <line key={j} x1={j * 2.3} x2={j * 2.3} y2="100" />)}</g></>
  } else if (kind === 'pot') {
    o = <><rect width="100" height="100" fill={d} /><ellipse cx="50" cy="88" rx="30" ry="4" fill="#3E393222" /><path d="M36 26h28l2 8c14 8 18 22 14 34-3 10-12 16-30 16s-27-6-30-16c-4-12 0-26 14-34z" fill={a} /><path d="M33 40q17 7 34 0M28 54q22 8 44 0M27 67q23 8 46 0" stroke={b} strokeWidth="2" fill="none" /><ellipse cx="50" cy="26" rx="14" ry="3.5" fill={b} /></>
  } else if (kind === 'basket') {
    o = <><rect width="100" height="100" fill={d} /><defs><clipPath id="cb"><path d="M18 40h64l-8 46H26z" /></clipPath></defs><path d="M18 40h64l-8 46H26z" fill={a} /><g clipPath="url(#cb)" stroke={b} strokeWidth="2.2">{Array.from({ length: 16 }, (_, j) => <g key={j}><line x1={j * 8 - 30} y1="40" x2={j * 8 + 30} y2="90" /><line x1={j * 8 + 30} y1="40" x2={j * 8 - 30} y2="90" /></g>)}</g><path d="M22 40q28-34 56 0" stroke={b} strokeWidth="3" fill="none" /></>
  } else if (kind === 'stitch') {
    o = <><rect width="100" height="100" fill={d} /><rect x="6" y="6" width="88" height="88" fill="none" stroke={a} strokeWidth="1.2" strokeDasharray="3 2.5" />{[0, 1, 2, 3].flatMap(r => [0, 1, 2, 3].map(q => <g key={`${r}${q}`} transform={`translate(${22 + q * 19} ${22 + r * 19})`} fill={a}><circle r="2.4" />{[0, 72, 144, 216, 288].map(t => <ellipse key={t} cy="-6" rx="1.8" ry="3.4" transform={`rotate(${t})`} />)}</g>))}</>
  } else {
    o = <><rect width="100" height="100" fill={d} /><circle cx="50" cy="48" r="32" fill={a} /><circle cx="50" cy="48" r="23" fill={d} /><circle cx="50" cy="48" r="14" fill={b} />{Array.from({ length: 12 }, (_, j) => <line key={j} x1="50" y1="48" x2={50 + 44 * Math.cos(j * Math.PI / 6)} y2={48 + 44 * Math.sin(j * Math.PI / 6)} stroke={a} strokeWidth="1" opacity=".5" />)}</>
  }
  return <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">{o}</svg>
}
