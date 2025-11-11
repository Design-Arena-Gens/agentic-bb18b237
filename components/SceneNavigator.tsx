'use client';

import { Scene } from '@/lib/scenes';
import clsx from 'clsx';

type SceneNavigatorProps = {
  scenes: Scene[];
  activeSceneId: string;
  onSelect: (sceneId: string) => void;
};

export function SceneNavigator({ scenes, activeSceneId, onSelect }: SceneNavigatorProps) {
  return (
    <nav className="flex flex-col gap-4">
      {scenes.map((scene) => {
        const active = scene.id === activeSceneId;
        return (
          <button
            key={scene.id}
            type="button"
            onClick={() => onSelect(scene.id)}
            className={clsx(
              'text-left p-4 rounded-xl transition-all border border-slate-700/60 hover:border-mist/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-mist/80',
              active
                ? 'bg-slate-900/80 shadow-glow border-mist/60'
                : 'bg-slate-900/40 text-slate-400 hover:text-mist'
            )}
          >
            <div className="uppercase tracking-wide text-xs text-slate-400">{scene.location}</div>
            <div className="font-display text-lg text-mist mt-1">{scene.title}</div>
            <p className="text-sm text-slate-300/80 mt-2 line-clamp-3">{scene.synopsis}</p>
          </button>
        );
      })}
    </nav>
  );
}
