import type { ReactNode } from 'react';

export interface LegendItem {
  label: ReactNode;
  /** 색 견본 클래스, 예: 'bg-emerald-500' */
  swatch: string;
}

export function Legend({ items }: { items: LegendItem[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-1.5">
          <span className={`inline-block h-2.5 w-4 rounded-sm ${item.swatch}`} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export function StatusBanner({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div
      role="status"
      className={`rounded-lg px-3 py-2 text-sm ${
        ok ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200' : 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
      }`}
    >
      {children}
    </div>
  );
}
