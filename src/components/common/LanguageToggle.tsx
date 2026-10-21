import { useI18n, type Lang } from '../../i18n';

const OPTIONS: { id: Lang; label: string }[] = [
  { id: 'ko', label: '한국어' },
  { id: 'en', label: 'English' },
];

/** 인터페이스 언어 전환 (한국어 / English) */
export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t('lang.label')} className="mb-2 flex rounded-lg bg-slate-100 p-1">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={lang === o.id}
          onClick={() => setLang(o.id)}
          className={`flex-1 rounded-md px-2 py-1 text-xs font-medium transition ${
            lang === o.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
