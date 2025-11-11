'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Scene } from '@/lib/scenes';
import clsx from 'clsx';

const FRAME_DURATION = 2400;

export function SceneCarousel({ scene }: { scene: Scene }) {
  const frames = scene.frames;
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);

  useEffect(() => {
    setActiveFrameIndex(0);
  }, [scene.id]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveFrameIndex((prev) => (prev + 1) % frames.length);
    }, FRAME_DURATION);

    return () => window.clearInterval(timer);
  }, [frames.length]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-slate-700/60 shadow-xl">
      <div className="relative aspect-[4/3]">
        {frames.map((frame, index) => {
          const active = index === activeFrameIndex;
          return (
            <div
              key={frame.id}
              className={clsx(
                'absolute inset-0 transition-opacity duration-700 ease-in-out scene-gradient',
                active ? 'opacity-100 z-20' : 'opacity-0 z-10'
              )}
            >
              <Image
                src={frame.image}
                alt={frame.cue}
                fill
                className="object-cover mix-blend-screen"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-900/10 via-slate-900/40 to-slate-950" />
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4 bg-gradient-to-t from-slate-950/90 via-slate-950/70 to-transparent">
        <div className="flex items-center gap-4">
          {frames.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setActiveFrameIndex(index)}
              className={clsx(
                'h-2 flex-1 rounded-full transition-all',
                index === activeFrameIndex ? 'bg-mist' : 'bg-slate-600/60 hover:bg-slate-500'
              )}
              aria-label={`Show frame ${index + 1} ${frame.cue}`}
            />
          ))}
        </div>
        <div className="frame-card p-4 rounded-2xl border border-slate-800/60">
          <h3 className="font-display text-lg text-mist uppercase tracking-wide">{scene.title}</h3>
          <p className="text-sm text-slate-300/90 mt-2">{frames[activeFrameIndex].cue}</p>
          <p className="text-xs text-slate-400/80 mt-3">{frames[activeFrameIndex].microMotion}</p>
        </div>
      </div>
    </div>
  );
}
