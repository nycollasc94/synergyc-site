// Placeholder visual até as fotos reais serem adicionadas em /public/images
export default function ImagePlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 ${className}`} role="img" aria-label={label}>
      <div className="p-6 text-center">
        <svg className="mx-auto mb-2 text-brand-300" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="2" /><path d="M21 15l-5-5-9 9" />
        </svg>
        <p className="text-xs font-medium text-brand-400">{label}</p>
      </div>
    </div>
  );
}
