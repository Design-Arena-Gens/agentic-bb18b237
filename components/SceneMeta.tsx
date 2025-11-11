import { Scene } from '@/lib/scenes';

export function SceneMeta({ scene }: { scene: Scene }) {
  return (
    <section className="space-y-6">
      <header>
        <p className="uppercase tracking-[0.35em] text-xs text-slate-400">Scene dossier</p>
        <h1 className="font-display text-4xl text-mist mt-2">{scene.title}</h1>
        <p className="text-sm text-slate-400 mt-2">{scene.location}</p>
      </header>

      <article className="space-y-4 text-slate-200/80 leading-relaxed">
        <p>{scene.synopsis}</p>
        <div className="p-4 rounded-2xl border border-slate-700/60 bg-slate-900/50 shadow-inner">
          <h2 className="font-display text-sm text-mist uppercase tracking-widest">Atmosphere</h2>
          <p className="text-sm text-slate-300/90 mt-2">{scene.atmosphere}</p>
        </div>
      </article>

      <div className="space-y-3">
        <h2 className="font-display text-sm text-mist uppercase tracking-widest">Mouth Illusion Notes</h2>
        <p className="text-sm text-slate-300/90 leading-relaxed">{scene.mouthIllusion}</p>
      </div>
    </section>
  );
}
