import { useCallback, useEffect, useRef, useState } from 'react';

/** 0 → 1 로 진행하는 애니메이션 시간 t 와 재생 컨트롤 */
export function usePlayback(durationMs: number) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const tRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last: number | null = null;
    const step = (now: number) => {
      const dt = last === null ? 0 : now - last;
      last = now;
      const next = Math.min(1, tRef.current + dt / durationMs);
      tRef.current = next;
      setT(next);
      if (next >= 1) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, durationMs]);

  const seek = useCallback((v: number) => {
    tRef.current = v;
    setT(v);
  }, []);
  const play = useCallback(() => {
    if (tRef.current >= 1) seek(0);
    setPlaying(true);
  }, [seek]);
  const pause = useCallback(() => setPlaying(false), []);
  const reset = useCallback(() => {
    setPlaying(false);
    seek(0);
  }, [seek]);
  const toggle = useCallback(() => (playing ? pause() : play()), [playing, pause, play]);

  return { t, playing, play, pause, reset, seek, toggle };
}

export type Playback = ReturnType<typeof usePlayback>;
