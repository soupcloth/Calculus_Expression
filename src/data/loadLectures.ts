import type { Lecture, Section, TopicTag } from '../types/course';

/**
 * content/lectures/lecture-N.md (Obsidian 노트 원문) 를 그대로 불러와 Lecture 로 변환한다.
 * 본문은 한 글자도 요약하지 않고, `## ` 제목 단위로 Section 을 나눌 뿐이다.
 */
const rawNotes = import.meta.glob('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** 노트 원문에 없는 메타데이터 (사이드바 제목 · 주제 태그) */
export interface LectureMeta {
  /** 0 = 기초 단계 (content/lectures/foundations.md), 1.. = lecture-N.md */
  number: number;
  kind?: 'foundation';
  /** /content 기준 노트 경로 (생략하면 lectures/lecture-N.md) */
  file?: string;
  /** 날짜 대신 보여줄 시기 표기 */
  when?: string;
  title: string;
  topics: TopicTag[];
}

/**
 * 시각화 버튼을 붙일 위치. 노트 원문은 건드리지 않고,
 * `match` 를 포함하는 줄의 끝에 `[label](viz:vizId)` 를 덧붙인다.
 */
export interface VizAnchor {
  lecture: number;
  /** 줄 안에 포함된 문자열 (원문에서 유일해야 함) */
  match: string;
  vizId: string;
  label: string;
  /** 시각화 초기 상태 옵션 (예: { example: 'jump' }) */
  options?: Record<string, string>;
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.+)$/);
    if (kv) data[kv[1]] = kv[2].trim();
  }
  return { data, body: raw.slice(m[0].length) };
}

function injectVizLinks(body: string, lectureNumber: number, anchors: VizAnchor[]): string {
  const lines = body.split('\n');
  for (const a of anchors.filter((x) => x.lecture === lectureNumber)) {
    const hits = lines.flatMap((l, i) => (l.includes(a.match) ? [i] : []));
    if (hits.length !== 1) {
      console.warn(`[viz anchor] lecture ${lectureNumber}: "${a.match}" matched ${hits.length} lines (expected 1)`);
      continue;
    }
    const query = a.options ? `?${new URLSearchParams(a.options)}` : '';
    lines[hits[0]] = `${lines[hits[0]].replace(/\s+$/, '')} [${a.label}](viz:${a.vizId}${query})`;
  }
  return lines.join('\n');
}

function splitSections(body: string, lectureId: string): Section[] {
  const sections: Section[] = [];
  let current: { heading: string; lines: string[] } | null = null;
  let intro: string[] = [];
  const push = () => {
    if (!current) return;
    sections.push({
      id: `${lectureId}-s${sections.length + 1}`,
      heading: current.heading,
      markdown: current.lines.join('\n').trim(),
    });
  };
  let inFence = false;
  for (const line of body.split('\n')) {
    if (/^```/.test(line)) inFence = !inFence;
    if (inFence || /^```/.test(line)) {
      if (current) current.lines.push(line);
      else intro.push(line);
      continue;
    }
    if (/^# /.test(line)) continue; // 강의 제목은 ContentArea 헤더가 대신 보여준다
    const h = line.match(/^## (.+)$/);
    if (h) {
      push();
      current = { heading: h[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    } else {
      intro.push(line);
    }
  }
  push();
  const introText = intro.join('\n').trim();
  if (introText) sections.unshift({ id: `${lectureId}-intro`, heading: '개요', markdown: introText });
  return sections;
}

export function loadLectures(metas: LectureMeta[], anchors: VizAnchor[]): Lecture[] {
  return metas.map((meta) => {
    const file = meta.file ?? (meta.kind === 'foundation' ? 'lectures/foundations.md' : `lectures/lecture-${meta.number}.md`);
    const path = `/content/${file}`;
    const raw = rawNotes[path];
    if (raw === undefined) throw new Error(`Missing lecture note: ${path}`);
    const { data, body } = parseFrontmatter(raw.replace(/\r\n/g, '\n'));
    const id = `lec-${String(meta.number).padStart(2, '0')}`;
    const cleaned = body.replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]\s*/g, ''); // Obsidian [[위키링크]] 제거
    return {
      id,
      kind: meta.kind,
      when: meta.when,
      number: meta.number,
      date: data.lecture_date ?? '',
      title: meta.title,
      topics: meta.topics,
      sections: splitSections(injectVizLinks(cleaned, meta.number, anchors), id),
    };
  });
}
