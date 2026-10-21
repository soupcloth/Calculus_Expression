import type { Course, Lecture } from '../../types/course';
import { extractVizLinks } from '../../lib/vizLink';
import { lectureBadge } from '../../lib/format';
import { useI18n } from '../../i18n';
import { LanguageToggle } from '../common/LanguageToggle';

interface SidebarProps {
  courses: Course[];
  course: Course;
  onCourseChange: (courseId: string) => void;
  selectedId: string;
  onSelect: (lectureId: string) => void;
  /** 모바일에서 서랍(drawer)처럼 열림 */
  open: boolean;
  onClose: () => void;
}

const countViz = (lecture: Lecture) =>
  lecture.sections.reduce((n, s) => n + extractVizLinks(s.markdown).length, 0);

export function Sidebar({ courses, course, onCourseChange, selectedId, onSelect, open, onClose }: SidebarProps) {
  const { lang, t } = useI18n();
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/30 md:hidden" onClick={onClose} aria-hidden />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform md:static md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <header className="border-b border-slate-200 px-5 py-4">
          <LanguageToggle />
          {courses.length > 1 && (
            <div role="tablist" aria-label={t('sidebar.courses')} className="mb-3 flex rounded-lg bg-slate-100 p-1">
              {courses.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={c.id === course.id}
                  onClick={() => onCourseChange(c.id)}
                  className={`flex-1 rounded-md px-2 py-1.5 text-sm font-medium transition ${
                    c.id === course.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          )}
          <p className="text-xs font-semibold tracking-wide text-indigo-600">{course.code}</p>
          <h1 className="mt-0.5 text-[15px] font-semibold leading-snug text-slate-900">{course.title}</h1>
          <p className="mt-1 text-xs text-slate-500">
            {course.instructor} · {course.term}
          </p>
        </header>

        <nav className="flex-1 overflow-y-auto p-3" aria-label={t('sidebar.lectures')}>
          <ol className="space-y-1">
            {course.lectures.map((lecture) => {
              const active = lecture.id === selectedId;
              const vizCount = countViz(lecture);
              return (
                <li key={lecture.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(lecture.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full rounded-lg px-3 py-2.5 text-left transition ${
                      active ? 'bg-indigo-50 ring-1 ring-indigo-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className={lecture.kind === 'foundation' ? 'font-semibold text-emerald-700' : undefined}>
                        {lectureBadge(lecture, lang).label}
                      </span>
                      {lectureBadge(lecture, lang).date && (
                        <time dateTime={lecture.date || undefined}>{lectureBadge(lecture, lang).date}</time>
                      )}
                    </div>
                    <div className={`mt-0.5 text-sm font-medium ${active ? 'text-indigo-900' : 'text-slate-800'}`}>
                      {(lang === 'en' && course.titlesEn?.[lecture.number]) || lecture.title}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {lecture.topics.map((t) => (
                        <span key={t.code} title={t.title} className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                          {t.code}
                        </span>
                      ))}
                      {vizCount > 0 && (
                        <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700">
                          {t('sidebar.viz', { n: vizCount })}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </aside>
    </>
  );
}
