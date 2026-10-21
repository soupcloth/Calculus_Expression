import { useCallback, useState } from 'react';
import { courses } from './data';
import { useI18n } from './i18n';
import type { VizLaunch } from './types/visualization';
import { Sidebar } from './components/layout/Sidebar';
import { ContentArea } from './components/layout/ContentArea';
import { VizOverlay } from './components/layout/VizOverlay';

/**
 * 3단 레이아웃
 *  ┌──────────┬───────────────────────────┐
 *  │ Sidebar  │ ContentArea (마크다운)      │   + VizOverlay (본문 위에 뜨는 창 / 슬라이드 패널)
 *  └──────────┴───────────────────────────┘
 * Sidebar 위쪽에서 과목(MATH 1X03 / MATH 1B03)을 고르면 강의 목록이 바뀐다.
 */
export default function App() {
  const { lang } = useI18n();
  const [courseId, setCourseId] = useState(courses[0].id);
  const [lectureId, setLectureId] = useState(courses[0].lectures[0].id);
  const [activeViz, setActiveViz] = useState<VizLaunch | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const course = courses.find((c) => c.id === courseId) ?? courses[0];
  const lecture = course.lectures.find((l) => l.id === lectureId) ?? course.lectures[0];
  const vizInfo = activeViz ? (course.visualizations[activeViz.vizId] ?? null) : null;

  const selectCourse = useCallback((id: string) => {
    const next = courses.find((c) => c.id === id);
    if (!next) return;
    setCourseId(next.id);
    setLectureId(next.lectures[0].id);
    setActiveViz(null); // 다른 과목의 시각화가 남아 있지 않도록
  }, []);
  const selectLecture = useCallback((id: string) => {
    setLectureId(id);
    setSidebarOpen(false);
  }, []);
  const closeViz = useCallback(() => setActiveViz(null), []);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800">
      <Sidebar
        courses={courses}
        course={course}
        onCourseChange={selectCourse}
        selectedId={lecture.id}
        onSelect={selectLecture}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <ContentArea
        lecture={lecture}
        visualizations={course.visualizations}
        onOpenViz={setActiveViz}
        onOpenSidebar={() => setSidebarOpen(true)}
        practiceKey={course.practice ? `${course.id}/${lecture.id}` : undefined}
        title={(lang === 'en' && course.titlesEn?.[lecture.number]) || lecture.title}
      />
      <VizOverlay launch={activeViz} info={vizInfo} onClose={closeViz} />
    </div>
  );
}
