import React, { useState, useEffect, useMemo } from 'react';
import { AppSettings, ProgressState, SentenceUnit, WorldId } from './types';
import { SENTENCES, WORLDS } from './data/curriculum';
import { audioEngine } from './services/audioEngine';
import { WorldSelector } from './components/WorldSelector';
import { ListenAndBuildStage } from './components/ListenAndBuildStage';
import { ParentSettingsModal } from './components/ParentSettingsModal';
import { Illustration } from './components/Illustrations';
import { LayoutGrid, Star, Settings, Lock, X } from 'lucide-react';

const SETTINGS_KEY = 'parolino_3color_settings_v2';
const PROGRESS_KEY = 'parolino_3color_progress_v2';

const DEFAULT_SETTINGS: AppSettings = {
  speechRate: 0.86,
  selectedVoiceURI: '',
  soundEffects: true,
  showTextOnComplete: false, // 100% Zero-reading experience by default!
  parentLang: 'it',
};

const DEFAULT_PROGRESS: ProgressState = {
  completedSentenceIds: [],
  voiceRecordedSentenceIds: [],
  stars: 0,
};

export const App: React.FC = () => {
  const [selectedWorld, setSelectedWorld] = useState<WorldId | 'mix' | null>(null);
  const [mixSeed, setMixSeed] = useState(1);

  // Discreet adult gate for parent settings
  const [showGate, setShowGate] = useState(false);
  const [gateNums, setGateNums] = useState({ a: 11, b: 6 });
  const [gateInput, setGateInput] = useState('');
  const [showParentModal, setShowParentModal] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const activeSentences: SentenceUnit[] = useMemo(() => {
    if (!selectedWorld) return [];
    if (selectedWorld === 'mix') {
      // Prioritize uncompleted sentences in a fun 15-sentence mix across all 6 worlds
      const uncompleted = SENTENCES.filter(
        (s) => !progress.completedSentenceIds.includes(s.id)
      );
      const pool = uncompleted.length >= 15 ? [...uncompleted] : [...SENTENCES];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(
          Math.abs(Math.sin(mixSeed * 997 + i * 31)) * (i + 1)
        );
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, 15);
    }
    return SENTENCES.filter((s) => s.worldId === selectedWorld);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedWorld, mixSeed]);

  const initialSentenceIndex = useMemo(() => {
    if (!selectedWorld || selectedWorld === 'mix') return 0;
    const firstUncompleted = activeSentences.findIndex(
      (s) => !progress.completedSentenceIds.includes(s.id)
    );
    return firstUncompleted >= 0 ? firstUncompleted : 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedWorld]);

  const activeWorldMeta = useMemo(
    () => WORLDS.find((w) => w.id === selectedWorld) || null,
    [selectedWorld]
  );

  const handleCompleteSentence = (sentenceId: string) => {
    setProgress((prev) => {
      const already = prev.completedSentenceIds.includes(sentenceId);
      return {
        ...prev,
        stars: prev.stars + (already ? 1 : 3),
        completedSentenceIds: already
          ? prev.completedSentenceIds
          : [...prev.completedSentenceIds, sentenceId],
      };
    });
  };

  const handleRecordSentenceVoice = (sentenceId: string) => {
    setProgress((prev) => {
      const already = prev.voiceRecordedSentenceIds.includes(sentenceId);
      return {
        ...prev,
        stars: prev.stars + (already ? 1 : 2),
        voiceRecordedSentenceIds: already
          ? prev.voiceRecordedSentenceIds
          : [...prev.voiceRecordedSentenceIds, sentenceId],
      };
    });
  };

  const openAdultGate = () => {
    setGateNums({
      a: Math.floor(Math.random() * 9) + 11,
      b: Math.floor(Math.random() * 7) + 3,
    });
    setGateInput('');
    setShowGate(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      {/* ULTRA-CLEAN ZERO-TEXT HEADER */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {/* Left: World Map Button (Pure Icons, Zero Words!) */}
          <button
            onClick={() => {
              audioEngine.stopSpeaking();
              audioEngine.playPop(settings.soundEffects);
              setSelectedWorld(null);
            }}
            className="btn-tactile h-13 px-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-300 flex items-center gap-2.5 shadow-sm"
            aria-label="Mappa dei mondi"
          >
            <LayoutGrid className="w-6 h-6 text-slate-700" />
            {activeWorldMeta && (
              <Illustration id={activeWorldMeta.illustrationId} className="w-8 h-8" />
            )}
          </button>

          {/* Center: Signature 3-Color Visual Emblem [Blue + Amber + Green] */}
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg bg-sky-500 shadow-sm" />
            <span className="text-slate-300 font-black text-sm">+</span>
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg bg-amber-500 shadow-sm" />
            <span className="text-slate-300 font-black text-sm">+</span>
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg bg-emerald-500 shadow-sm" />
          </div>

          {/* Right: Golden Stars + Discreet Parent Settings Icon */}
          <div className="flex items-center gap-2.5">
            <div className="h-12 px-3.5 rounded-2xl bg-amber-100/90 border-2 border-amber-300 flex items-center gap-1.5 text-amber-800 font-display font-bold text-lg shadow-sm">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span>{progress.stars}</span>
            </div>

            <button
              onClick={openAdultGate}
              className="w-11 h-11 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-400 hover:text-slate-600 flex items-center justify-center"
              aria-label="Impostazioni genitori"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT: Either Illustrated World Map OR 3-Color Listen & Build Stage */}
      <main className="flex-1 pb-10">
        {!selectedWorld ? (
          <WorldSelector
            progress={progress}
            settings={settings}
            onSelectWorld={(w) => {
              if (w === 'mix') setMixSeed((s) => s + 1);
              setSelectedWorld(w);
            }}
          />
        ) : (
          <ListenAndBuildStage
            key={`${selectedWorld}-${mixSeed}`}
            sentences={activeSentences}
            initialIndex={initialSentenceIndex}
            settings={settings}
            progress={progress}
            onCompleteSentence={handleCompleteSentence}
            onRecordSentenceVoice={handleRecordSentenceVoice}
            onBackToWorlds={() => setSelectedWorld(null)}
          />
        )}
      </main>

      {/* Discreet Adult Math Gate */}
      {showGate && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xs w-full p-5 shadow-2xl border-2 border-slate-100 animate-pop">
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-5 h-5 text-slate-500" />
              <button
                onClick={() => setShowGate(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (parseInt(gateInput.trim(), 10) === gateNums.a + gateNums.b) {
                  setShowGate(false);
                  setShowParentModal(true);
                } else {
                  setGateInput('');
                }
              }}
              className="space-y-3"
            >
              <div className="bg-slate-50 rounded-2xl p-3 text-center font-display font-bold text-2xl text-slate-800 border border-slate-200">
                {gateNums.a} + {gateNums.b} = ?
              </div>
              <input
                type="number"
                inputMode="numeric"
                autoFocus
                value={gateInput}
                onChange={(e) => setGateInput(e.target.value)}
                className="w-full text-center text-2xl font-bold py-2.5 rounded-2xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-slate-800 text-white font-bold"
              >
                OK
              </button>
            </form>
          </div>
        </div>
      )}

      {showParentModal && (
        <ParentSettingsModal
          settings={settings}
          progress={progress}
          onUpdateSettings={(patch) => setSettings((prev) => ({ ...prev, ...patch }))}
          onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
          onClose={() => setShowParentModal(false)}
        />
      )}
    </div>
  );
};

export default App;
