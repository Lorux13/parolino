import React, { useState, useEffect } from 'react';
import { AppSettings, ParentLanguage, ProgressState } from '../types';
import { SENTENCES, WORLDS } from '../data/curriculum';
import { X, Volume2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

interface ParentSettingsModalProps {
  settings: AppSettings;
  progress: ProgressState;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

const LABELS: Record<
  ParentLanguage,
  {
    title: string;
    subtitle: string;
    completedTotal: string;
    voiceAttempts: string;
    speedLabel: string;
    voiceLabel: string;
    testBtn: string;
    sfxLabel: string;
    subtitleToggleLabel: string;
    subtitleToggleHint: string;
    sentencesListTitle: string;
    resetBtn: string;
    resetConfirm: string;
  }
> = {
  it: {
    title: 'Impostazioni Genitori',
    subtitle:
      'Interfaccia 100% visiva e vocale per il bambino (zero testo da leggere). Blu = Chi · Ambra = Azione · Verde = Che cosa.',
    completedTotal: 'Frasi costruite',
    voiceAttempts: 'Frasi ripetute a voce',
    speedLabel: 'Velocità voce italiana',
    voiceLabel: 'Voce italiana del dispositivo',
    testBtn: 'Prova',
    sfxLabel: 'Suoni musicali',
    subtitleToggleLabel: 'Mostra frase scritta dopo il completamento',
    subtitleToggleHint: 'Disattivato di default per non richiedere lettura',
    sentencesListTitle: 'Catalogo delle 90 Frasi (Italiano / Danese)',
    resetBtn: 'Azzera progressi',
    resetConfirm: 'Vuoi azzerare tutte le frasi completate e le stelle?',
  },
  da: {
    title: 'Forældreindstillinger',
    subtitle:
      '100% visuel og lydbaseret app uden tekst, så barnet ikke behøver at læse. Blå = Hvem · Gul = Handling · Grøn = Hvad.',
    completedTotal: 'Byggede sætninger',
    voiceAttempts: 'Indtalte sætninger',
    speedLabel: 'Italiensk talehastighed',
    voiceLabel: 'Enhedens italienske stemme',
    testBtn: 'Test',
    sfxLabel: 'Lydeffekter',
    subtitleToggleLabel: 'Vis skrevet sætning efter færdiggørelse',
    subtitleToggleHint: 'Slået fra som standard (100% uden læsning)',
    sentencesListTitle: 'Alle 90 Sætninger (Italiensk / Dansk)',
    resetBtn: 'Nulstil fremskridt',
    resetConfirm: 'Vil du nulstille alle færdige sætninger og stjerner?',
  },
};

export const ParentSettingsModal: React.FC<ParentSettingsModalProps> = ({
  settings,
  progress,
  onUpdateSettings,
  onResetProgress,
  onClose,
}) => {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const lang = settings.parentLang;
  const t = LABELS[lang];

  useEffect(() => {
    const load = () => setVoices(audioEngine.getItalianVoices());
    load();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 shadow-2xl border-2 border-slate-100 space-y-6 animate-pop">
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800">{t.title}</h2>
            <p className="text-xs text-slate-500 mt-1">{t.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Toggle IT / DA */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
            <button
              onClick={() => onUpdateSettings({ parentLang: 'it' })}
              className={`px-4 py-1.5 rounded-xl text-xs font-extrabold ${
                lang === 'it' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              🇮🇹 Italiano
            </button>
            <button
              onClick={() => onUpdateSettings({ parentLang: 'da' })}
              className={`px-4 py-1.5 rounded-xl text-xs font-extrabold ${
                lang === 'da' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              🇩🇰 Dansk
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs font-extrabold">
            <span className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-800 border border-sky-200">
              {t.completedTotal}: {progress.completedSentenceIds.length} / {SENTENCES.length}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
              🎤 {t.voiceAttempts}: {progress.voiceRecordedSentenceIds.length}
            </span>
          </div>
        </div>

        {/* Audio & Zero-Text Controls */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">
              {t.speedLabel}: <span className="text-sky-600">{settings.speechRate}x</span>
            </label>
            <input
              type="range"
              min="0.65"
              max="1.05"
              step="0.05"
              value={settings.speechRate}
              onChange={(e) => onUpdateSettings({ speechRate: parseFloat(e.target.value) })}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1">
              {t.voiceLabel}
            </label>
            <div className="flex gap-2">
              <select
                value={settings.selectedVoiceURI}
                onChange={(e) => onUpdateSettings({ selectedVoiceURI: e.target.value })}
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold bg-white"
              >
                <option value="">Auto (it-IT)</option>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <button
                onClick={() =>
                  audioEngine.speakItalian('Il bambino mangia la pizza!', {
                    rate: settings.speechRate,
                    voiceURI: settings.selectedVoiceURI,
                    forceTts: true,
                  })
                }
                className="px-3 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold flex items-center gap-1"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.testBtn}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <div className="text-xs font-extrabold text-slate-700">{t.subtitleToggleLabel}</div>
              <div className="text-[11px] text-slate-500">{t.subtitleToggleHint}</div>
            </div>
            <button
              onClick={() =>
                onUpdateSettings({ showTextOnComplete: !settings.showTextOnComplete })
              }
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold ${
                settings.showTextOnComplete
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {settings.showTextOnComplete ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-extrabold text-slate-700">{t.sfxLabel}</span>
            <button
              onClick={() => onUpdateSettings({ soundEffects: !settings.soundEffects })}
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold ${
                settings.soundEffects
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {settings.soundEffects ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* All 90 Sentences Bilingual Reference List for Dad & Mom */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-base text-slate-800">
            {t.sentencesListTitle}
          </h3>
          <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-2xl divide-y divide-slate-100 p-2 bg-white">
            {WORLDS.map((w) => {
              const wSents = SENTENCES.filter((s) => s.worldId === w.id);
              return (
                <div key={w.id} className="py-2 px-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                    {lang === 'da' ? w.titleDa : w.titleIt} (
                    {wSents.filter((s) => progress.completedSentenceIds.includes(s.id)).length}/
                    {wSents.length})
                  </div>
                  <div className="space-y-1">
                    {wSents.map((sent) => {
                      const done = progress.completedSentenceIds.includes(sent.id);
                      return (
                        <div
                          key={sent.id}
                          className="flex items-center justify-between text-xs py-1 px-2 rounded-lg hover:bg-slate-50"
                        >
                          <div>
                            <span className="font-bold text-slate-800">🇮🇹 {sent.fullItalian}</span>
                            <span className="text-slate-400 mx-1.5">·</span>
                            <span className="text-slate-500">🇩🇰 {sent.danish}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {done && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                            <button
                              onClick={() =>
                                audioEngine.speakItalian(sent.fullItalian, {
                                  rate: settings.speechRate,
                                  voiceURI: settings.selectedVoiceURI,
                                  forceTts: true,
                                })
                              }
                              className="p-1 rounded hover:bg-slate-200 text-slate-500"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset */}
        <div className="flex justify-end">
          <button
            onClick={() => {
              if (window.confirm(t.resetConfirm)) {
                onResetProgress();
              }
            }}
            className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-extrabold flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
