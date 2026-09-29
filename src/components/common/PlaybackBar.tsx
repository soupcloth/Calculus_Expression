import type { Playback } from '../../hooks/usePlayback';

export function PlaybackBar({ pb }: { pb: Playback }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={pb.toggle}
        className="min-w-24 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
      >
        {pb.playing ? '❚❚ 일시정지' : pb.t >= 1 ? '↻ 다시 재생' : '▶ 재생'}
      </button>
      <button
        type="button"
        onClick={pb.reset}
        className="rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-slate-100"
      >
        처음으로
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.001}
        value={pb.t}
        aria-label="애니메이션 진행도"
        onChange={(e) => {
          pb.pause();
          pb.seek(Number(e.target.value));
        }}
        className="flex-1 accent-indigo-600"
      />
      <span className="w-14 text-right font-mono text-sm tabular-nums text-slate-600">
        t={pb.t.toFixed(2)}
      </span>
    </div>
  );
}
