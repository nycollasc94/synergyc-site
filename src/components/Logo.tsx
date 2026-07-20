import Link from 'next/link';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Synergyc Fisioterapia e Pilates — página inicial">
      <svg width="30" height="42" viewBox="0 0 60 84" fill="none" aria-hidden="true">
        <path d="M38 4C22 16 14 26 22 42c8 16 0 26-14 38" stroke={light ? '#9ca3af' : '#8a8f98'} strokeWidth="5" strokeLinecap="round" />
        <path d="M42 8c-12 12-18 22-11 36 7 14 1 24-11 34" stroke="#2ba695" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="39" cy="14" r="3" fill="#2ba695" />
        <circle cx="33" cy="26" r="4" fill="#2ba695" />
        <circle cx="31" cy="40" r="5" fill="#2ba695" />
        <circle cx="34" cy="54" r="4" fill="#2ba695" />
        <circle cx="28" cy="66" r="3" fill="#2ba695" />
      </svg>
      <span className="leading-tight">
        <span className={`block text-lg font-semibold tracking-[0.18em] ${light ? 'text-white' : 'text-gray-600'}`}>SYNERGYC</span>
        <span className="block text-[0.6rem] font-medium tracking-[0.22em] text-brand-500">FISIOTERAPIA E PILATES</span>
      </span>
    </Link>
  );
}
