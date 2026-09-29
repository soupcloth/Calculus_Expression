import { useCallback, useState } from 'react';
import { course } from './data/course';
import type { VizLaunch } from './types/visualization';
import { Sidebar } from './components/layout/Sidebar';
import { ContentArea } from './components/layout/ContentArea';
import { VizOverlay } from './components/layout/VizOverlay';

/**
 * 3단 레이아웃
 *  ┌──────────┬───────────────────────────┐
 *  │ Sidebar  │ ContentArea (마크다운)      │   + VizOverlay (본문 위에 뜨는 창 / 슬라이드 패널)
 *  └──────────┴───────────────────────────┘
 */
export default function App() {
  const [lectureId, setLectureId] = useState(course.lectures[0].id);
  const [activeViz, setActiveViz] = useState<VizLaunch | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const lecture = course.lectures.find((l) => l.id === lectureId) ?? course.lectures[0];
  const vizInfo = activeViz ? (course.visualizations[activeViz.vizId] ?? null) : null;

  const selectLecture = useCallback((id: string) => {
    setLectureId(id);
    setSidebarOpen(false);
  }, []);
  const closeViz = useCallback(() => setActiveViz(null), []);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800">
      <Sidebar
        course={course}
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
      />
      <VizOverlay launch={activeViz} info={vizInfo} onClose={closeViz} />
    </div>
  );
}
