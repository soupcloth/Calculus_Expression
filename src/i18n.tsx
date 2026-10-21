import { EN } from './i18nEn';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'ko' | 'en';

/** 인터페이스(버튼·라벨) 문구. 강의 본문과 시각화 안쪽 설명은 한국어 그대로다. */
const DICT = {
  ko: {
    'lang.label': '인터페이스 언어',
    'sidebar.courses': '과목 선택',
    'sidebar.lectures': '강의 목록',
    'sidebar.viz': '▶ 시각화 {n}',
    'content.openList': '강의 목록 열기',
    'content.toPractice': '🐍 연습장으로',
    'content.practiceTitle': '🐍 직접 연습해 보기',
    'content.practiceHint': '이 강의 내용을 자유롭게 써 보는 칸입니다. 쓴 코드는 이 브라우저에 저장돼요. (Ctrl/⌘ + Enter 로 실행)',
    'content.practiceInitial': '# 여기에 코드를 써 보세요\n',
    'content.practiceLabel': '연습장',
    'lecture.foundation': '기초 단계',
    'viz.notFound': '시각화를 찾을 수 없습니다',
    'viz.idMissing': 'vizId “{id}” 가 데이터에 없습니다.',
    'viz.dock': '⇥ 옆에 고정',
    'viz.float': '⧉ 떠 있는 창',
    'viz.close': '닫기',
    'viz.unknown': '알 수 없는 시각화: {id}',
    'play.pause': '❚❚ 일시정지',
    'play.replay': '↻ 다시 재생',
    'play.play': '▶ 재생',
    'play.reset': '처음으로',
    'play.progress': '애니메이션 진행도',
    'py.run': '▶ 실행',
    'py.stop': '■ 중지',
    'py.reset': '초기화',
    'py.editor': '파이썬 코드 편집기',
    'py.stopped': '\n⏹ 실행을 중지했습니다.',
    'py.stdin': '입력 (input() 이 읽을 값, 한 줄에 하나)',
    'py.loading': '파이썬을 불러오는 중… (처음 한 번만 몇 초 걸려요)',
    'py.noOutput': '(출력 없음)',
  },
  en: {
    'lang.label': 'Interface language',
    'sidebar.courses': 'Choose a course',
    'sidebar.lectures': 'Lectures',
    'sidebar.viz': '▶ Visualizations {n}',
    'content.openList': 'Open lecture list',
    'content.toPractice': '🐍 Go to practice',
    'content.practiceTitle': '🐍 Try it yourself',
    'content.practiceHint': 'A free space to experiment with this lecture. Your code is saved in this browser. (Run with Ctrl/⌘ + Enter)',
    'content.practiceInitial': '# Write your code here\n',
    'content.practiceLabel': 'Scratchpad',
    'lecture.foundation': 'Foundations',
    'viz.notFound': 'Visualization not found',
    'viz.idMissing': 'vizId “{id}” is not in the data.',
    'viz.dock': '⇥ Dock to side',
    'viz.float': '⧉ Floating window',
    'viz.close': 'Close',
    'viz.unknown': 'Unknown visualization: {id}',
    'play.pause': '❚❚ Pause',
    'play.replay': '↻ Replay',
    'play.play': '▶ Play',
    'play.reset': 'Reset',
    'play.progress': 'Animation progress',
    'py.run': '▶ Run',
    'py.stop': '■ Stop',
    'py.reset': 'Reset',
    'py.editor': 'Python code editor',
    'py.stopped': '\n⏹ Execution stopped.',
    'py.stdin': 'Input (values read by input(), one per line)',
    'py.loading': 'Loading Python… (a few seconds, first time only)',
    'py.noOutput': '(no output)',
  },
} as const;

export type MessageKey = keyof (typeof DICT)['ko'];
type Vars = Record<string, string | number>;

interface I18n {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: MessageKey, vars?: Vars) => string;
  /** 코드 안의 한국어 문구를 영어 모드에서 사전(EN)으로 번역한다. 사전에 없으면 한국어 그대로. */
  tr: (ko: string, vars?: Vars) => string;
}

const STORAGE_KEY = 'lang';
const I18nContext = createContext<I18n | null>(null);

function initialLang(): Lang {
  let lang: Lang = 'ko';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') lang = saved;
  } catch {
    /* 저장소를 못 읽는 환경이면 기본값 */
  }
  document.documentElement.lang = lang;
  return lang;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    document.documentElement.lang = l; // fmt() 같은 비-React 코드가 같은 렌더에서 바로 읽을 수 있도록 먼저 바꾼다
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* 무시 */
    }
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => {
        let s: string = DICT[lang][key];
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
        return s;
      },
      tr: (ko, vars) => {
        let s = lang === 'en' ? (EN[ko] ?? ko) : ko;
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
        return s;
      },
    }),
    [lang, setLang],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <LangProvider>');
  return ctx;
}
