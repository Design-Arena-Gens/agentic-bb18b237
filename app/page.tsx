'use client';

import { useState } from 'react';
import { scenes } from '@/lib/scenes';
import { SceneNavigator } from '@/components/SceneNavigator';
import { SceneCarousel } from '@/components/SceneCarousel';
import { SceneMeta } from '@/components/SceneMeta';
import { MouthAnalysis } from '@/components/MouthAnalysis';

export default function HomePage() {
  const [activeSceneId, setActiveSceneId] = useState(scenes[0].id);
  const activeScene = scenes.find((scene) => scene.id === activeSceneId) ?? scenes[0];

  return (
    <main className="px-6 py-12 lg:px-16 xl:px-24">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <section className="frame-card border border-slate-700/60 rounded-3xl p-8 shadow-2xl shadow-slate-900/60">
            <div className="flex flex-col gap-4">
              <p className="uppercase tracking-[0.45em] text-xs text-slate-500">Grotesque fruit tableau · Stop-motion concept</p>
              <h1 className="font-display text-4xl md:text-5xl text-mist">Fruit Cannibalism Lookbook</h1>
              <p className="text-sm md:text-base text-slate-300/90 max-w-2xl">
                Sequenced AI stills curated to imply motion without mesh deformation. Each vignette leverages micro transitions and atmospheric depth to sell the cannibalistic bite.
              </p>
            </div>
          </section>

          <SceneCarousel scene={activeScene} />
        </div>

        <div className="space-y-10">
          <SceneMeta scene={activeScene} />
          <SceneNavigator scenes={scenes} activeSceneId={activeSceneId} onSelect={setActiveSceneId} />
        </div>
      </div>

      <MouthAnalysis />
    </main>
  );
}
