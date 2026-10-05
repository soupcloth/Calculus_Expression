/**
 * 브라우저 안에서 진짜 파이썬(Pyodide, WebAssembly)을 실행한다.
 * 무한 루프로 화면이 멈추지 않도록 Web Worker 에서 돌리고, 중지하면 워커를 통째로 종료한다.
 * 워커는 모든 코드 셀이 하나를 공유한다 (Pyodide 는 처음 한 번만 내려받는다).
 */
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';

const WORKER_SOURCE = `
importScripts('${PYODIDE_URL}');
const ready = loadPyodide();
onmessage = async (e) => {
  const { id, code, stdin } = e.data;
  const py = await ready;
  postMessage({ id, type: 'start' });
  const lines = stdin.length ? stdin.split('\\n') : [];
  let next = 0;
  py.setStdin({ stdin: () => (next < lines.length ? lines[next++] : undefined) });
  py.setStdout({ batched: (s) => postMessage({ id, type: 'out', text: s + '\\n' }) });
  py.setStderr({ batched: (s) => postMessage({ id, type: 'out', text: s + '\\n' }) });
  try {
    await py.runPythonAsync(code, { globals: py.globals.get('dict')() });
    postMessage({ id, type: 'done' });
  } catch (err) {
    const msg = String(err && err.message ? err.message : err);
    // Pyodide 내부 프레임(/lib/python312.zip/...)은 학생 코드와 무관하니 숨긴다
    postMessage({ id, type: 'error', text: msg.replace(/(  File "\\/lib\\/[^\\n]*\\n(?:    [^\\n]*\\n)*)+/g, '') });
  }
};
postMessage({ type: 'boot' });
`;

type Listener = (msg: { id?: number; type: string; text?: string }) => void;

let worker: Worker | null = null;
let nextId = 1;
const listeners = new Set<Listener>();
let bootPromise: Promise<void> | null = null;

function spawn() {
  const url = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: 'text/javascript' }));
  const w = new Worker(url);
  w.onmessage = (e) => listeners.forEach((l) => l(e.data));
  worker = w;
  bootPromise = new Promise((resolve) => {
    const on: Listener = (m) => {
      if (m.type === 'boot') {
        listeners.delete(on);
        resolve();
      }
    };
    listeners.add(on);
  });
}

export interface RunHandle {
  /** 실행이 끝나면(정상·에러 모두) resolve. 중지하면 reject */
  done: Promise<{ ok: boolean }>;
  stop: () => void;
}

/** 코드를 실행하고 출력을 onOutput 으로 흘려보낸다. onStart 는 파이썬이 로딩된 뒤 실제 실행이 시작될 때 호출. */
export function runPython(code: string, stdin: string, onOutput: (text: string) => void, onStart: () => void): RunHandle {
  if (!worker) spawn();
  const id = nextId++;
  let rejectRun: (e: Error) => void = () => {};
  const done = new Promise<{ ok: boolean }>((resolve, reject) => {
    rejectRun = reject;
    const l: Listener = (m) => {
      if (m.id !== id) return;
      if (m.type === 'start') onStart();
      else if (m.type === 'out') onOutput(m.text ?? '');
      else if (m.type === 'done') {
        listeners.delete(l);
        resolve({ ok: true });
      } else if (m.type === 'error') {
        listeners.delete(l);
        onOutput(m.text ?? '');
        resolve({ ok: false });
      }
    };
    listeners.add(l);
    bootPromise!.then(() => worker?.postMessage({ id, code, stdin }));
  });
  return {
    done,
    stop() {
      worker?.terminate();
      worker = null;
      bootPromise = null;
      listeners.clear();
      rejectRun(new Error('stopped'));
    },
  };
}
