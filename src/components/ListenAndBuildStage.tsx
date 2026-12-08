import React, { useState, useEffect, useMemo, useRef } from 'react';
import { AppSettings, CardEntity, ProgressState, SentenceUnit } from '../types';
import { OBJECTS, SUBJECTS, VERBS, getOptionsForSlot } from '../data/curriculum';
import { Illustration } from './Illustrations';
import {
  Volume2,
  Snail,
  User,
  Zap,
  Shapes,
  ArrowRight,
  RotateCcw,
  Mic,
  Square,
  Headphones,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  audioEngine,
  startVoiceCapture,
  ActiveRecordingSession,
} from '../services/audioEngine';

interface ListenAndBuildStageProps {
  sentences: SentenceUnit[];
  initialIndex?: number;
  settings: AppSettings;
  progress: ProgressState;
  onCompleteSentence: (sentenceId: string) => void;
  onRecordSentenceVoice: (sentenceId: string) => void;
  onBackToWorlds: () => void;
}

export const ListenAndBuildStage: React.FC<ListenAndBuildStageProps> = ({
  sentences,
  initialIndex = 0,
  settings,
  progress,
  onCompleteSentence,
  onRecordSentenceVoice,
  onBackToWorlds,
}) => {
  const [index, setIndex] = useState(initialIndex);
  const sentence = sentences[index] || sentences[0];

  const [pickedSub, setPickedSub] = useState<CardEntity | null>(null);
  const [pickedVerb, setPickedVerb] = useState<CardEntity | null>(null);
  const [pickedObj, setPickedObj] = useState<CardEntity | null>(null);

  const [wrongCardId, setWrongCardId] = useState<string | null>(null);
  const [missesOnCurrentSlot, setMissesOnCurrentSlot] = useState(0);
  const [isSpeakingPrompt, setIsSpeakingPrompt] = useState(false);
  const [karaokeHighlight, setKaraokeHighlight] = useState<0 | 1 | 2 | 3 | 4>(0);

  // Optional child voice repeat after building the sentence
  const [isRecording, setIsRecording] = useState(false);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const recSessionRef = useRef<ActiveRecordingSession | null>(null);
  const recTimerRef = useRef<number | null>(null);

  const targetSub = SUBJECTS[sentence.subjectId];
  const targetVerb = VERBS[sentence.verbId];
  const targetObj = OBJECTS[sentence.objectId];

  // Active slot: 1 = Blue (Chi), 2 = Amber (Azione), 3 = Green (Cosa), 4 = Complete!
  const currentStep: 1 | 2 | 3 | 4 = !pickedSub
    ? 1
    : !pickedVerb
    ? 2
    : !pickedObj
    ? 3
    : 4;

  const currentOptions = useMemo(() => {
    if (currentStep === 4) return [];
    return getOptionsForSlot(sentence, currentStep);
  }, [sentence, currentStep]);

  const speakFullPrompt = async (slow = false) => {
    setIsSpeakingPrompt(true);
    await audioEngine.speakItalian(sentence.fullItalian, {
      rate: slow ? 0.62 : settings.speechRate,
      voiceURI: settings.selectedVoiceURI,
      forceTts: true,
    });
    setIsSpeakingPrompt(false);
  };

  // Reset & auto-speak whenever sentence changes
  useEffect(() => {
    if (recSessionRef.current) {
      recSessionRef.current.cancel();
      recSessionRef.current = null;
    }
    if (recTimerRef.current) {
      window.clearTimeout(recTimerRef.current);
      recTimerRef.current = null;
    }
    setPickedSub(null);
    setPickedVerb(null);
    setPickedObj(null);
    setWrongCardId(null);
    setMissesOnCurrentSlot(0);
    setKaraokeHighlight(0);
    setIsRecording(false);
    setVoiceLevel(0);
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });

    const timer = window.setTimeout(() => {
      speakFullPrompt(false);
    }, 280);

    return () => {
      window.clearTimeout(timer);
      audioEngine.stopSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sentence.id]);

  const playKaraokeCelebration = async (
    sub: CardEntity,
    verb: CardEntity,
    obj: CardEntity
  ) => {
    setKaraokeHighlight(1);
    await audioEngine.speakItalian(sub.spokenIt, {
      rate: Math.min(0.85, settings.speechRate),
      voiceURI: settings.selectedVoiceURI,
      forceTts: true,
    });
    await new Promise((r) => setTimeout(r, 90));

    setKaraokeHighlight(2);
    await audioEngine.speakItalian(verb.spokenIt, {
      rate: Math.min(0.85, settings.speechRate),
      voiceURI: settings.selectedVoiceURI,
      forceTts: true,
    });
    await new Promise((r) => setTimeout(r, 90));

    setKaraokeHighlight(3);
    await audioEngine.speakItalian(obj.spokenIt, {
      rate: Math.min(0.85, settings.speechRate),
      voiceURI: settings.selectedVoiceURI,
      forceTts: true,
    });
    await new Promise((r) => setTimeout(r, 200));

    setKaraokeHighlight(4);
    await audioEngine.speakItalian(sentence.fullItalian, {
      rate: settings.speechRate,
      voiceURI: settings.selectedVoiceURI,
      forceTts: true,
    });
    setKaraokeHighlight(0);
  };

  const handleSelectOption = async (option: CardEntity) => {
    if (currentStep === 4) return;

    const targetForSlot =
      currentStep === 1 ? targetSub : currentStep === 2 ? targetVerb : targetObj;

    if (option.id === targetForSlot.id) {
      setMissesOnCurrentSlot(0);
      setWrongCardId(null);

      if (currentStep === 1) {
        setPickedSub(option);
        audioEngine.playSyllableNote(0, settings.soundEffects);
        await audioEngine.speakItalian(option.spokenIt, {
          rate: settings.speechRate,
          voiceURI: settings.selectedVoiceURI,
          forceTts: true,
        });
      } else if (currentStep === 2) {
        setPickedVerb(option);
        audioEngine.playSyllableNote(1, settings.soundEffects);
        await audioEngine.speakItalian(option.spokenIt, {
          rate: settings.speechRate,
          voiceURI: settings.selectedVoiceURI,
          forceTts: true,
        });
      } else if (currentStep === 3) {
        setPickedObj(option);
        audioEngine.playSuccessChord(settings.soundEffects);
        onCompleteSentence(sentence.id);
        setTimeout(() => {
          if (pickedSub && pickedVerb) {
            playKaraokeCelebration(pickedSub, pickedVerb, option);
          }
        }, 240);
      }
    } else {
      // Gentle non-punitive feedback: wobble + replay the target sentence slowly
      setWrongCardId(option.id);
      setMissesOnCurrentSlot((m) => m + 1);
      audioEngine.playGentleHint(settings.soundEffects);
      setTimeout(() => setWrongCardId(null), 400);
      speakFullPrompt(true);
    }
  };

  const finishRecording = async () => {
    if (!recSessionRef.current) return;
    if (recTimerRef.current) {
      window.clearTimeout(recTimerRef.current);
      recTimerRef.current = null;
    }
    const active = recSessionRef.current;
    recSessionRef.current = null;
    setIsRecording(false);
    setVoiceLevel(0);
    const res = await active.stop();
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return res.audioUrl;
    });
    onRecordSentenceVoice(sentence.id);
    audioEngine.playSuccessChord(settings.soundEffects);
  };

  const handleToggleMic = async () => {
    if (isRecording) {
      await finishRecording();
      return;
    }
    try {
      audioEngine.stopSpeaking();
      audioEngine.playPop(settings.soundEffects);
      const sess = await startVoiceCapture((lvl) => setVoiceLevel(lvl), false);
      recSessionRef.current = sess;
      setIsRecording(true);
      recTimerRef.current = window.setTimeout(() => {
        finishRecording();
      }, 4000);
    } catch {
      setIsRecording(false);
    }
  };

  const goNextSentence = () => {
    audioEngine.playPop(settings.soundEffects);
    if (index < sentences.length - 1) {
      setIndex(index + 1);
    } else {
      onBackToWorlds();
    }
  };

  const trayTheme =
    currentStep === 1
      ? 'bg-sky-50/90 border-sky-300'
      : currentStep === 2
      ? 'bg-amber-50/90 border-amber-300'
      : 'bg-emerald-50/90 border-emerald-300';

  const cardTheme =
    currentStep === 1
      ? 'bg-white hover:bg-sky-50 border-sky-300 shadow-tactile-blue'
      : currentStep === 2
      ? 'bg-white hover:bg-amber-50 border-amber-300 shadow-tactile-amber'
      : 'bg-white hover:bg-emerald-50 border-emerald-300 shadow-tactile-green';

  const targetIdForCurrentSlot =
    currentStep === 1
      ? targetSub.id
      : currentStep === 2
      ? targetVerb.id
      : targetObj.id;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* Visual Progress Stepping Dots Bar (Zero Reading!) */}
      <div className="flex items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border-2 border-slate-200/80 shadow-sm">
        <button
          onClick={() => {
            audioEngine.playPop(settings.soundEffects);
            setIndex((i) => Math.max(0, i - 1));
          }}
          disabled={index === 0}
          className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-30 text-slate-700 flex items-center justify-center shrink-0"
          aria-label="Precedente"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          {sentences.map((s, idx) => {
            const isCurrent = idx === index;
            const isDone = progress.completedSentenceIds.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => {
                  audioEngine.playPop(settings.soundEffects);
                  setIndex(idx);
                }}
                className={`rounded-full transition-all ${
                  isCurrent
                    ? 'w-7 h-3.5 bg-sky-500 ring-4 ring-sky-200'
                    : isDone
                    ? 'w-3.5 h-3.5 bg-amber-400 hover:scale-125'
                    : 'w-3 h-3 bg-slate-200 hover:bg-slate-300'
                }`}
                aria-label={`Frase ${idx + 1}`}
              />
            );
          })}
        </div>

        <button
          onClick={() => {
            audioEngine.playPop(settings.soundEffects);
            setIndex((i) => Math.min(sentences.length - 1, i + 1));
          }}
          disabled={index === sentences.length - 1}
          className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-30 text-slate-700 flex items-center justify-center shrink-0"
          aria-label="Successiva"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* GIANT AUDIO PROMPT POD: Big Pulsing Speaker + Slow Snail (Zero Text!) */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => speakFullPrompt(false)}
          className={`btn-tactile relative w-24 h-24 sm:w-28 sm:h-28 rounded-[2rem] bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-tactile-blue transition-transform ${
            isSpeakingPrompt ? 'scale-105 ring-8 ring-sky-200' : 'hover:scale-105'
          }`}
          aria-label="Ascolta la frase"
        >
          <Volume2 className={`w-12 h-12 sm:w-14 sm:h-14 ${isSpeakingPrompt ? 'animate-bounce' : ''}`} />
        </button>

        <button
          onClick={() => speakFullPrompt(true)}
          className="btn-tactile w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-800 flex items-center justify-center shadow-sm"
          aria-label="Ascolta lentamente"
        >
          <Snail className="w-8 h-8 sm:w-9 sm:h-9" />
        </button>
      </div>

      {/* ================= THE 3-COLOR VISUAL GRAMMAR TRAIN ================= */}
      <div
        className={`bg-white rounded-[2.2rem] border-2 p-4 sm:p-6 shadow-card transition-all ${
          karaokeHighlight === 4
            ? 'border-amber-400 ring-4 ring-amber-200'
            : 'border-slate-200/90'
        }`}
      >
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5 items-stretch">
          {/* SLOT 1: SKY BLUE — SUBJECT (Person Silhouette Icon, Zero Words) */}
          <button
            onClick={() => {
              if (pickedSub) {
                audioEngine.speakItalian(pickedSub.spokenIt, {
                  rate: settings.speechRate,
                  voiceURI: settings.selectedVoiceURI,
                  forceTts: true,
                });
              } else {
                speakFullPrompt(false);
              }
            }}
            className={`relative rounded-3xl p-3 sm:p-5 border-2 flex flex-col items-center justify-center min-h-[138px] sm:min-h-[184px] transition-all ${
              karaokeHighlight === 1 || karaokeHighlight === 4
                ? 'bg-sky-100 border-sky-500 scale-105 shadow-lg'
                : currentStep === 1
                ? 'bg-sky-50 border-sky-500 ring-4 ring-sky-200'
                : pickedSub
                ? 'bg-sky-50/70 border-sky-300'
                : 'bg-sky-50/30 border-dashed border-sky-300'
            }`}
            aria-label="Colore Blu: Chi"
          >
            {/* Pure Visual Grammar Badge */}
            <span className="absolute top-2 left-2 sm:top-3 sm:left-3 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>

            {pickedSub ? (
              <div className="animate-pop flex flex-col items-center mt-2">
                <Illustration
                  id={pickedSub.illustrationId}
                  className="w-20 h-20 sm:w-28 sm:h-28"
                />
              </div>
            ) : (
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-sky-100 border-2 border-sky-300 flex items-center justify-center ${
                  currentStep === 1 ? 'animate-pulse' : 'opacity-60'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-sky-500" />
              </div>
            )}
          </button>

          {/* SLOT 2: WARM AMBER — ACTION VERB (Zap Action Icon, Zero Words) */}
          <button
            onClick={() => {
              if (pickedVerb) {
                audioEngine.speakItalian(pickedVerb.spokenIt, {
                  rate: settings.speechRate,
                  voiceURI: settings.selectedVoiceURI,
                  forceTts: true,
                });
              } else {
                speakFullPrompt(false);
              }
            }}
            className={`relative rounded-3xl p-3 sm:p-5 border-2 flex flex-col items-center justify-center min-h-[138px] sm:min-h-[184px] transition-all ${
              karaokeHighlight === 2 || karaokeHighlight === 4
                ? 'bg-amber-100 border-amber-500 scale-105 shadow-lg'
                : currentStep === 2
                ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-200'
                : pickedVerb
                ? 'bg-amber-50/70 border-amber-300'
                : 'bg-amber-50/30 border-dashed border-amber-300'
            }`}
            aria-label="Colore Ambra: Azione"
          >
            <span className="absolute top-2 left-2 sm:top-3 sm:left-3 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </span>

            {pickedVerb ? (
              <div className="animate-pop flex flex-col items-center mt-2">
                <Illustration
                  id={pickedVerb.illustrationId}
                  className="w-20 h-20 sm:w-28 sm:h-28"
                />
              </div>
            ) : (
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center ${
                  currentStep === 2 ? 'animate-pulse' : 'opacity-60'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-amber-500" />
              </div>
            )}
          </button>

          {/* SLOT 3: EMERALD GREEN — OBJECT (Shapes Icon, Zero Words) */}
          <button
            onClick={() => {
              if (pickedObj) {
                audioEngine.speakItalian(pickedObj.spokenIt, {
                  rate: settings.speechRate,
                  voiceURI: settings.selectedVoiceURI,
                  forceTts: true,
                });
              } else {
                speakFullPrompt(false);
              }
            }}
            className={`relative rounded-3xl p-3 sm:p-5 border-2 flex flex-col items-center justify-center min-h-[138px] sm:min-h-[184px] transition-all ${
              karaokeHighlight === 3 || karaokeHighlight === 4
                ? 'bg-emerald-100 border-emerald-500 scale-105 shadow-lg'
                : currentStep === 3
                ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-200'
                : pickedObj
                ? 'bg-emerald-50/70 border-emerald-300'
                : 'bg-emerald-50/30 border-dashed border-emerald-300'
            }`}
            aria-label="Colore Verde: Che cosa"
          >
            <span className="absolute top-2 left-2 sm:top-3 sm:left-3 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Shapes className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>

            {pickedObj ? (
              <div className="animate-pop flex flex-col items-center mt-2">
                <Illustration
                  id={pickedObj.illustrationId}
                  className="w-20 h-20 sm:w-28 sm:h-28"
                />
              </div>
            ) : (
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center ${
                  currentStep === 3 ? 'animate-pulse' : 'opacity-60'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500" />
              </div>
            )}
          </button>
        </div>

        {/* Optional subtle post-completion caption ONLY if enabled by Parents (OFF by default!) */}
        {currentStep === 4 && settings.showTextOnComplete && (
          <div className="mt-4 text-center font-display font-bold text-2xl text-slate-700 tracking-wide animate-pop">
            {sentence.fullItalian.toUpperCase()}
          </div>
        )}
      </div>

      {/* ================= COLOR-MATCHED VISUAL CHOICE TRAY OR COMPLETION CONTROLS ================= */}
      {currentStep < 4 ? (
        <div className={`rounded-[2.2rem] border-2 p-4 sm:p-6 transition-colors ${trayTheme}`}>
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {currentOptions.map((opt) => {
              const isShaking = wrongCardId === opt.id;
              const showGoldenHelp =
                missesOnCurrentSlot >= 2 && opt.id === targetIdForCurrentSlot;

              return (
                <div key={opt.id} className="relative">
                  {/* Main Big Illustrated Card (Zero Words!) */}
                  <button
                    onClick={() => handleSelectOption(opt)}
                    className={`btn-tactile w-full rounded-3xl p-4 sm:p-6 border-2 flex flex-col items-center justify-center min-h-[136px] sm:min-h-[176px] transition-all ${cardTheme} ${
                      isShaking ? 'animate-shake border-rose-400' : ''
                    } ${
                      showGoldenHelp
                        ? 'ring-4 ring-amber-400 scale-105 bg-amber-50/80'
                        : ''
                    }`}
                    aria-label={opt.spokenIt}
                  >
                    <Illustration
                      id={opt.illustrationId}
                      className="w-24 h-24 sm:w-32 sm:h-32"
                    />
                  </button>

                  {/* Corner Mini Speaker Button: Lets the child listen to what ANY picture means before choosing! */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      audioEngine.playPop(settings.soundEffects);
                      audioEngine.speakItalian(opt.spokenIt, {
                        rate: settings.speechRate,
                        voiceURI: settings.selectedVoiceURI,
                        forceTts: true,
                      });
                    }}
                    className="btn-tactile absolute top-2.5 right-2.5 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100/90 hover:bg-slate-200 text-slate-600 flex items-center justify-center shadow-sm"
                    aria-label={`Ascolta ${opt.spokenIt}`}
                  >
                    <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* PURE ICON CELEBRATION BAR: Replay Karaoke 🔊 | Optional Mic Repeat 🎤 + Headphones 🎧 | Redo 🔄 | Next ➡️ */
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-[2.2rem] p-5 flex flex-wrap items-center justify-between gap-4 animate-pop">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center shadow-sm">
              <Sparkles className="w-8 h-8 fill-current" />
            </div>

            {/* Replay 3-block Karaoke */}
            <button
              onClick={() => {
                if (pickedSub && pickedVerb && pickedObj) {
                  playKaraokeCelebration(pickedSub, pickedVerb, pickedObj);
                }
              }}
              className="btn-tactile w-16 h-16 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center shadow-tactile-blue"
              aria-label="Riascolta la frase"
            >
              <Volume2 className="w-8 h-8" />
            </button>

            {/* Optional Microphone Button to try saying the whole sentence! */}
            <button
              onClick={handleToggleMic}
              className={`btn-tactile h-16 px-5 rounded-2xl flex items-center justify-center gap-2 transition-all ${
                isRecording
                  ? 'bg-rose-600 text-white ring-4 ring-rose-300 animate-pulse'
                  : 'bg-white border-2 border-emerald-400 text-emerald-700 hover:bg-emerald-100 shadow-sm'
              }`}
              aria-label="Prova a ripetere la frase"
            >
              {isRecording ? (
                <>
                  <Square className="w-6 h-6 fill-current" />
                  <div className="flex items-end gap-1 h-6">
                    {[0.6, 1.0, 1.3, 0.9].map((m, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${Math.max(6, Math.min(24, Math.round((voiceLevel * m) / 3.5)))}px`,
                        }}
                        className="w-1.5 bg-white rounded-full transition-all duration-75"
                      />
                    ))}
                  </div>
                </>
              ) : (
                <Mic className="w-8 h-8" />
              )}
            </button>

            {/* Listen back to child's own recorded sentence */}
            {recordedUrl && !isRecording && (
              <button
                onClick={() => audioEngine.playAudioUrl(recordedUrl)}
                className="btn-tactile w-16 h-16 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 flex items-center justify-center shadow-tactile-amber animate-pop"
                aria-label="Ascolta la tua voce"
              >
                <Headphones className="w-8 h-8" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Redo same sentence */}
            <button
              onClick={() => {
                audioEngine.playPop(settings.soundEffects);
                setPickedSub(null);
                setPickedVerb(null);
                setPickedObj(null);
                setTimeout(() => speakFullPrompt(false), 200);
              }}
              className="btn-tactile w-14 h-16 rounded-2xl bg-white border-2 border-emerald-300 text-emerald-700 flex items-center justify-center"
              aria-label="Rifai"
            >
              <RotateCcw className="w-6 h-6" />
            </button>

            {/* Giant Bouncing Next Sentence Button (Zero Text!) */}
            <button
              onClick={goNextSentence}
              className="btn-tactile w-28 sm:w-36 h-16 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-tactile-green"
              aria-label="Prossima frase"
            >
              <ArrowRight className="w-10 h-10 stroke-[2.8]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
