export default function Logo({ size = 36 }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <defs><linearGradient id="g" x1="0" y1="0" x2="48" y2="48"><stop stopColor="#34d399"/><stop offset="1" stopColor="#f59e0b"/></linearGradient></defs>
        <path d="M9 14l3-6h24l3 6v26a3 3 0 01-3 3H12a3 3 0 01-3-3V14z" fill="url(#g)"/>
        <path d="M17 14a7 7 0 0014 0" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M17 36l7-17 7 17M20 31h8" stroke="#0a0a0a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="text-xl font-extrabold tracking-wider">AZADO<span className="text-emerald-400">FY</span></span>
    </div>);
}
