import { useEffect, useRef } from 'react';
import type { Lecture } from '../../types/course';
import type { VisualizationInfo, VizLaunch } from '../../types/visualization';
import { lectureBadge } from '../../lib/format';
import { PythonRunner } from '../common/PythonRunner';
import { LectureMarkdown } from '../markdown/LectureMarkdown';

interface ContentAreaProps {
  lecture: Lecture;
  visualizations: Record<string, VisualizationInfo>;
  onOpenViz: (launch: VizLaunch) => void;
  onOpenSidebar: () => void;
  /** 주어지면 강의 끝에 파이썬 연습장을 붙인다 (값은 저장용 키) */
  practiceKey?: string;
}

export function ContentArea({ lecture, visualizations, onOpenViz, onOpenSidebar, practiceKey }: ContentAreaProps) {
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
          aria-label="강의 목록 열기"
          className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100"
        >
          ☰
        </button>
        <span className="truncate text-sm font-medium">{lecture.title}</span>
      </div>

      <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        <header className="mb-2">
          {practiceKey && (
            <a href="#practice" onClick={(e) => { e.preventDefault(); document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' }); }} className="float-right rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">
              🐍 연습장으로
            </a>
          )}
          <p className="text-sm text-slate-500">
            {lectureBadge(lecture).label}
            {lectureBadge(lecture).date && (
              <>
                {' · '}
                <time dateTime={lecture.date || undefined}>{lectureBadge(lecture).date}</time>
              </>
            )}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{lecture.title}</h1>
          <ul className="mt-3 flex flex-wrap gap-2">
            {lecture.topics.map((t) => (
              <li key={t.code} className="rounded-full bg-white px-3 py-1 text-xs text-slate-700 ring-1 ring-slate-200">
                <span className="font-semibold text-indigo-700">{t.code}</span> {t.title}
              </li>
            ))}
          </ul>
        </header>

        {lecture.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-8 scroll-mt-6 border-t border-slate-200 pt-8">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">{section.heading}</h2>
            <LectureMarkdown markdown={section.markdown} visualizations={visualizations} onOpenViz={onOpenViz} />
          </section>
        ))}

        {practiceKey && (
          <section id="practice" className="mt-8 scroll-mt-6 border-t border-slate-200 pt-8">
            <h2 className="mb-1 text-xl font-semibold text-slate-900">🐍 직접 연습해 보기</h2>
            <p className="mb-3 text-sm text-slate-500">
              이 강의 내용을 자유롭게 써 보는 칸입니다. 쓴 코드는 이 브라우저에 저장돼요. (Ctrl/⌘ + Enter 로 실행)
            </p>
            <PythonRunner
              key={practiceKey}
              storageKey={practiceKey}
              initialCode={'# 여기에 코드를 써 보세요\n'}
              label="연습장"
              minRows={10}
            />
          </section>
        )}
      </article>
    </main>
  );
}
