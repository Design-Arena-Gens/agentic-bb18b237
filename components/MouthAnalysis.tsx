const analysisPoints = [
  {
    label: 'Crossfade timing',
    detail:
      'Maintain a two-to-one rhythm: two frames for “mouth open”, one for “mouth closed”. Loop seamlessly with easing to avoid visible jumps.'
  },
  {
    label: 'Micro parallax',
    detail:
      'Use subtle push-in or tilt adjustments between stills. The shift convinces the viewer there is volumetric motion rather than static swaps.'
  },
  {
    label: 'Texture continuity',
    detail:
      'Keep specular highlights glued to consistent coordinates. Any highlight drift kills the illusion that the jaw is hinged.'
  },
  {
    label: 'Sound design placeholder',
    detail:
      'Layer squelchy wet Foley hits on the “bite” frame and airy exhalations on the reset frame to deepen the grotesque realism.'
  }
];

export function MouthAnalysis() {
  return (
    <section className="mt-16">
      <h2 className="font-display text-2xl text-mist uppercase tracking-[0.25em]">Analysis of Mouth Movement</h2>
      <p className="text-sm text-slate-400 mt-3 max-w-3xl">
        This loop relies on frame substitution rather than mesh deformation. Each bite is implied through curated stills with controlled micro motion cues.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {analysisPoints.map((point) => (
          <div
            key={point.label}
            className="frame-card border border-slate-800/60 rounded-2xl p-5 flex flex-col gap-2"
          >
            <h3 className="font-display text-sm text-mist uppercase tracking-widest">{point.label}</h3>
            <p className="text-sm text-slate-300/90 leading-relaxed">{point.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
