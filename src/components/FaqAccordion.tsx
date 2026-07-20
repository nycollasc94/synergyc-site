'use client';

import { useState } from 'react';

type Item = { question: string; answer: string };

export default function FaqAccordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white">
      {items.map((item, i) => (
        <div key={item.question}>
          <button
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            <span className="font-medium text-ink">{item.question}</span>
            <span className={`text-brand-500 transition-transform ${openIndex === i ? 'rotate-45' : ''}`} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </button>
          {openIndex === i && <p className="px-6 pb-5 text-sm leading-relaxed text-gray-500">{item.answer}</p>}
        </div>
      ))}
    </div>
  );
}
