import React from 'react';
import { AppSettings, ProgressState, WorldId } from '../types';
import { SENTENCES, WORLDS } from '../data/curriculum';
import { Illustration } from './Illustrations';
import { Volume2, Shuffle, Check, Star } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

interface WorldSelectorProps {
  progress: ProgressState;
  settings: AppSettings;
  onSelectWorld: (worldId: WorldId | 'mix') => void;
}

export const WorldSelector: React.FC<WorldSelectorProps> = ({
  progress,
  settings,
  onSelectWorld,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-7">
      {/* Pure Visual 3-Color Grammar Legend + Audio Welcome Button (Zero text!) */}
      <div className="bg-white rounded-[2rem] p-4 sm:p-5 border-2 border-slate-200/80 shadow-card flex items-center justify-between gap-4">
        <button
          onClick={() => {
            audioEngine.playPop(settings.soundEffects);
            audioEngine.speakItalian(
              'Scegli un mondo, ascolta la frase e unisci i tre colori!',
              { rate: settings.speechRate, voiceURI: settings.selectedVoiceURI, forceTts: true }
            );
          }}
          className="btn-tactile w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-tactile-blue shrink-0"
          aria-label="Ascolta guida"
        >
          <Volume2 className="w-8 h-8" />
        </button>

        {/* Visual Mini Diagram showing [Blue] + [Amber] + [Green] */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-sky-100 border-2 border-sky-400 flex items-center justify-center shadow-sm">
            <Illustration id="bambino" className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <span className="text-slate-300 font-black text-xl">+</span>
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-100 border-2 border-amber-400 flex items-center justify-center shadow-sm">
            <Illustration id="verb_mangia" className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <span className="text-slate-300 font-black text-xl">+</span>
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-100 border-2 border-emerald-400 flex items-center justify-center shadow-sm">
            <Illustration id="pizza" className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
        </div>

        {/* Mix Magico / Shuffle All 90 Sentences Button (Pure Icons!) */}
        <button
          onClick={() => {
            audioEngine.playPop(settings.soundEffects);
            onSelectWorld('mix');
          }}
          className="btn-tactile h-16 px-5 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-500 text-white flex items-center justify-center gap-2 shadow-tactile shrink-0"
          aria-label="Mix casuale di tutte le frasi"
        >
          <Shuffle className="w-7 h-7" />
        </button>
      </div>

      {/* 6 Illustrated Themed Worlds Grid (Zero Reading Needed) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {WORLDS.map((world) => {
          const worldSentences = SENTENCES.filter((s) => s.worldId === world.id);
          const completedCount = worldSentences.filter((s) =>
            progress.completedSentenceIds.includes(s.id)
          ).length;
          const totalCount = worldSentences.length;
          const pct = totalCount > 0 ? completedCount / totalCount : 0;
          const isAllDone = completedCount === totalCount && totalCount > 0;

          // SVG Progress Ring geometry
          const radius = 58;
          const circumference = 2 * Math.PI * radius;
          const dashOffset = circumference * (1 - pct);

          return (
            <div
              key={world.id}
              className={`relative group bg-white rounded-[2.2rem] p-5 sm:p-6 border-2 ${world.accentBorder} shadow-card hover:shadow-xl transition-all flex flex-col items-center justify-between`}
            >
              {/* Top Corner Audio Preview Speaker */}
              <div className="w-full flex items-center justify-between mb-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.playPop(settings.soundEffects);
                    audioEngine.speakItalian(world.spokenTitleIt, {
                      rate: settings.speechRate,
                      voiceURI: settings.selectedVoiceURI,
                      forceTts: true,
                    });
                  }}
                  className="btn-tactile w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
                  aria-label={world.spokenTitleIt}
                >
                  <Volume2 className="w-5 h-5" />
                </button>

                {isAllDone ? (
                  <span className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </span>
                ) : (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-display font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>{completedCount}</span>
                  </div>
                )}
              </div>

              {/* Tappable Illustrated Medallion with Circular Progress Ring */}
              <button
                onClick={() => {
                  audioEngine.playPop(settings.soundEffects);
                  onSelectWorld(world.id);
                }}
                className="btn-tactile relative my-2 flex items-center justify-center focus:outline-none"
                aria-label={world.titleIt}
              >
                <svg className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90" viewBox="0 0 132 132">
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="8"
                  />
                  <circle
                    cx="66"
                    cy="66"
                    r={radius}
                    fill="none"
                    stroke={world.ringColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-500"
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Illustration id={world.illustrationId} className="w-24 h-24 sm:w-28 sm:h-28" />
                </div>
              </button>

              {/* Visual 15-Dot Mini Bar (Zero words!) */}
              <div className="w-full flex items-center justify-center gap-1 mt-2 flex-wrap">
                {worldSentences.map((sent) => {
                  const done = progress.completedSentenceIds.includes(sent.id);
                  return (
                    <span
                      key={sent.id}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        done ? 'bg-amber-400' : 'bg-slate-200'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
