import { useEffect, useRef } from 'react';
import type { Lecture } from '../../types/course';
import type { VisualizationInfo, VizLaunch } from '../../types/visualization';
import { lectureBadge } from '../../lib/format';
import { useI18n } from '../../i18n';
import { PythonRunner } from '../common/PythonRunner';
import { LectureMarkdown } from '../markdown/LectureMarkdown';

interface ContentAreaProps {
  lecture: Lecture;
  visualizations: Record<string, VisualizationInfo>;
  onOpenViz: (launch: VizLaunch) => void;
  onOpenSidebar: () => void;
  /** 주어지면 강의 끝에 파이썬 연습장을 붙인다 (값은 저장용 키) */
  practiceKey?: string;
  /** 인터페이스 언어에 맞게 고른 강의 제목 */
  title: string;
}

export function ContentArea({ lecture, visualizations, onOpenViz, onOpenSidebar, practiceKey, title }: ContentAreaProps) {
  const { lang, t } = useI18n();
  const scrollRef = useRef<HTMLElement>(null);

  // 강의가 바뀌면 맨 위부터 읽기 시작
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [lecture.id]);

  return (
    <main ref={scrollRef} className="min-w-0 flex-1 overflow-y-auto">
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-2 backdrop-blur md:hidden">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label={t('content.openList')}
          className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100"
        >
          ☰
        </button>
        <span className="truncate text-sm font-medium">{title}</span>
      </div>

      <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        <header className="mb-2">
          {practiceKey && (
            <a href="#practice" onClick={(e) => { e.preventDefault(); document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' }); }} className="float-right rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">
              {t('content.toPractice')}
            </a>
          )}
          <p className="text-sm text-slate-500">
            {lectureBadge(lecture, lang).label}
            {lectureBadge(lecture, lang).date && (
              <>
                {' · '}
                <time dateTime={lecture.date || undefined}>{lectureBadge(lecture, lang).date}</time>
              </>
            )}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
          <ul className="mt-3 flex flex-wrap gap-2">
            {lecture.topics.map((t) => (
              <li key={t.code} className="rounded-full bg-white px-3 py-1 text-xs text-slate-700 ring-1 ring-slate-200">
                <span className="font-semibold text-indigo-700">{t.code}</span> {t.title}
              </li>
            ))}
          </ul>
        </header>

        {(lang === 'en' && lecture.sectionsEn ? lecture.sectionsEn : lecture.sections).map((section) => (
          <section key={section.id} id={section.id} className="mt-8 scroll-mt-6 border-t border-slate-200 pt-8">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">{section.heading}</h2>
            <LectureMarkdown markdown={section.markdown} visualizations={visualizations} onOpenViz={onOpenViz} />
          </section>
        ))}

        {practiceKey && (
          <section id="practice" className="mt-8 scroll-mt-6 border-t border-slate-200 pt-8">
            <h2 className="mb-1 text-xl font-semibold text-slate-900">{t('content.practiceTitle')}</h2>
            <p className="mb-3 text-sm text-slate-500">
              {t('content.practiceHint')}
            </p>
            <PythonRunner
              key={practiceKey}
              storageKey={practiceKey}
              initialCode={t('content.practiceInitial')}
              label={t('content.practiceLabel')}
              minRows={10}
            />
          </section>
        )}
      </article>
    </main>
  );
}
