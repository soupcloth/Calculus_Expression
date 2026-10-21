import { useEffect, useRef, useState } from 'react';
import { runPython, type RunHandle } from '../../lib/python';
import { useI18n } from '../../i18n';

interface PythonRunnerProps {
  initialCode: string;
  /** 주어지면 입력한 코드를 브라우저에 저장해 새로고침 후에도 남긴다 (연습장용) */
  storageKey?: string;
  label?: string;
  minRows?: number;
}

type Status = 'idle' | 'loading' | 'running';

function load(key?: string): string | null {
  if (!key) return null;
  try {
    return localStorage.getItem(`py:${key}`);
  } catch {
    return null;
  }
}

/**
 * 수정·실행할 수 있는 파이썬 코드 칸.
 * Ctrl/⌘ + Enter 로 실행, Tab 은 공백 4칸. input() 은 아래 "입력" 칸의 줄을 차례로 읽는다.
 */
export function PythonRunner({ initialCode, storageKey, label = 'Python', minRows = 3 }: PythonRunnerProps) {
  const { t } = useI18n();
  const [code, setCode] = useState(() => load(storageKey) ?? initialCode);
  const [stdin, setStdin] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const handle = useRef<RunHandle | null>(null);

  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(`py:${storageKey}`, code);
    } catch {
      /* 저장 불가 환경이면 무시 */
    }
  }, [code, storageKey]);

  useEffect(() => () => handle.current?.stop(), []);

  const run = async () => {
    if (status !== 'idle') return;
    setOutput('');
    setFailed(false);
    setStatus('loading');
    const h = runPython(
      code,
      stdin,
      (t) => setOutput((o) => (o ?? '') + t),
      () => setStatus('running'),
    );
    handle.current = h;
    try {
      const { ok } = await h.done;
      setFailed(!ok);
    } catch {
      setOutput((o) => (o ?? '') + t('py.stopped'));
    } finally {
      handle.current = null;
      setStatus('idle');
    }
  };

  const stop = () => handle.current?.stop();
  const reset = () => {
    setCode(initialCode);
    setOutput(null);
  };

  const usesInput = /\binput\s*\(/.test(code);
  const rows = Math.max(minRows, code.split('\n').length);

  return (
    <div className="not-prose my-4 overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 py-1.5">
        <span className="text-xs font-semibold text-slate-600">🐍 {label}</span>
        <div className="flex items-center gap-2">
          {status === 'idle' ? (
            <button
              type="button"
              onClick={run}
              className="rounded bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              {t('py.run')}
            </button>
          ) : (
            <button
              type="button"
              onClick={stop}
              className="rounded bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
            >
              {t('py.stop')}
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            disabled={code === initialCode && output === null}
            className="rounded px-2 py-1 text-xs text-slate-600 hover:bg-slate-200 disabled:opacity-40"
          >
            {t('py.reset')}
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={rows}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={t('py.editor')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            void run();
          } else if (e.key === 'Tab' && !e.shiftKey) {
            e.preventDefault();
            const el = e.currentTarget;
            const { selectionStart: s, selectionEnd: end } = el;
            setCode(code.slice(0, s) + '    ' + code.slice(end));
            requestAnimationFrame(() => el.setSelectionRange(s + 4, s + 4));
          }
        }}
        className="block w-full resize-y bg-slate-900 px-4 py-3 font-mono text-[13px] leading-6 text-slate-100 outline-none"
      />

      {usesInput && (
        <label className="block border-t border-slate-200 bg-slate-50 px-3 py-2">
          <span className="text-xs font-medium text-slate-600">{t('py.stdin')}</span>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={2}
            spellCheck={false}
            className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs"
          />
        </label>
      )}

      {(output !== null || status !== 'idle') && (
        <pre
          className={`m-0 max-h-72 overflow-auto whitespace-pre-wrap border-t border-slate-200 px-4 py-3 font-mono text-[13px] leading-6 ${
            failed ? 'bg-rose-50 text-rose-800' : 'bg-slate-50 text-slate-800'
          }`}
        >
          {status === 'loading' && !output ? t('py.loading') : output || (status === 'idle' ? t('py.noOutput') : '')}
        </pre>
      )}
    </div>
  );
}
