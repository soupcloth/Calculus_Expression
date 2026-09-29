interface ExampleTabsProps {
  items: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
}

export function ExampleTabs({ items, activeId, onChange, ariaLabel }: ExampleTabsProps) {
  return (
    <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`rounded-lg px-3 py-1.5 text-sm ring-1 transition ${
              selected ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white text-slate-700 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/** options.example 가 가리키는 탭이 있으면 그것으로, 없으면 initialId 로 시작 */
export function initialTab(items: { id: string }[], requested: string | undefined, initialId: string) {
  return items.some((i) => i.id === requested) ? (requested as string) : initialId;
}
