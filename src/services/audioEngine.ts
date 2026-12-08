// Professional Audio, TTS, Dad-Voice IndexedDB & Gentle Speech Recognition Engine

const DB_NAME = 'parolino_voice_db';
const STORE_NAME = 'dad_voices';

class AudioEngine {
  private audioCtx: AudioContext | null = null;
  private dadVoiceCache: Map<string, string> = new Map();
  private currentAudioEl: HTMLAudioElement | null = null;

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  // --- Tactile UI Sound Effects (Web Audio Synthesizer - works 100% offline) ---
  playPop(enabled = true) {
    if (!enabled) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.07);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  playSyllableNote(stepIndex: number, enabled = true) {
    if (!enabled) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    // Pentatonic marimba notes (C5, D5, E5, G5, A5)
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const freq = notes[stepIndex % notes.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playSuccessChord(enabled = true) {
    if (!enabled) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const freqs = [523.25, 659.25, 783.99, 1046.5];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const start = ctx.currentTime + idx * 0.07;
      osc.frequency.setValueAtTime(f, start);
      gain.gain.setValueAtTime(0.14, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  }

  playGentleHint(enabled = true) {
    if (!enabled) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.linearRampToValueAtTime(300, now + 0.14);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  // --- IndexedDB for "Voce del Papà" Custom Recordings ---
  private openDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async initDadVoices(): Promise<string[]> {
    try {
      const db = await this.openDb();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const keysReq = store.getAllKeys();
        keysReq.onsuccess = async () => {
          const keys = (keysReq.result as string[]) || [];
          for (const key of keys) {
            const valReq = store.get(key);
            valReq.onsuccess = () => {
              if (valReq.result instanceof Blob) {
                const url = URL.createObjectURL(valReq.result);
                this.dadVoiceCache.set(key, url);
              }
            };
          }
          tx.oncomplete = () => resolve(keys);
        };
        keysReq.onerror = () => resolve([]);
      });
    } catch {
      return [];
    }
  }

  hasDadVoice(itemId: string): boolean {
    return this.dadVoiceCache.has(itemId);
  }

  getAllDadVoiceIds(): string[] {
    return Array.from(this.dadVoiceCache.keys());
  }

  async saveDadVoice(itemId: string, blob: Blob): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, itemId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    const oldUrl = this.dadVoiceCache.get(itemId);
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    this.dadVoiceCache.set(itemId, URL.createObjectURL(blob));
  }

  async deleteDadVoice(itemId: string): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(itemId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    const oldUrl = this.dadVoiceCache.get(itemId);
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    this.dadVoiceCache.delete(itemId);
  }

  // --- Italian TTS Engine ---
  getItalianVoices(): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices();
    return all.filter((v) => v.lang.toLowerCase().startsWith('it'));
  }

  private pickBestItalianVoice(preferredURI?: string): SpeechSynthesisVoice | null {
    const itVoices = this.getItalianVoices();
    if (itVoices.length === 0) return null;
    if (preferredURI) {
      const exact = itVoices.find((v) => v.voiceURI === preferredURI);
      if (exact) return exact;
    }
    // Prefer high-quality neural / online voices when available
    const scored = [...itVoices].sort((a, b) => {
      const score = (v: SpeechSynthesisVoice) => {
        const name = v.name.toLowerCase();
        let s = 0;
        if (name.includes('natural') || name.includes('online')) s += 10;
        if (name.includes('google')) s += 8;
        if (name.includes('elsa') || name.includes('isabella') || name.includes('diego') || name.includes('alice')) s += 6;
        if (v.lang === 'it-IT') s += 3;
        return s;
      };
      return score(b) - score(a);
    });
    return scored[0];
  }

  stopSpeaking() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.currentAudioEl) {
      this.currentAudioEl.pause();
      this.currentAudioEl.currentTime = 0;
      this.currentAudioEl = null;
    }
  }

  async playAudioUrl(url: string, playbackRate = 1.0): Promise<void> {
    this.stopSpeaking();
    return new Promise((resolve) => {
      const audio = new Audio(url);
      audio.playbackRate = playbackRate;
      this.currentAudioEl = audio;
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });
  }

  async speakItalian(
    text: string,
    options?: {
      rate?: number;
      voiceURI?: string;
      dadVoiceItemId?: string;
      forceTts?: boolean;
    }
  ): Promise<void> {
    const rate = options?.rate ?? 0.9;

    // Play Dad's real recorded voice if available for this item!
    if (!options?.forceTts && options?.dadVoiceItemId && this.dadVoiceCache.has(options.dadVoiceItemId)) {
      const url = this.dadVoiceCache.get(options.dadVoiceItemId)!;
      const dadRate = rate < 0.75 ? 0.82 : 1.0;
      await this.playAudioUrl(url, dadRate);
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    this.stopSpeaking();

    return new Promise((resolve) => {
      const utter = new SpeechSynthesisUtterance(text.toLowerCase());
      utter.lang = 'it-IT';
      utter.rate = rate;
      utter.pitch = 1.03; // Slightly warm & friendly pitch for kids

      const voice = this.pickBestItalianVoice(options?.voiceURI);
      if (voice) utter.voice = voice;

      let settled = false;
      const finish = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };

      // Safety timeout in case browser TTS hangs
      const safetyTimer = setTimeout(finish, Math.max(2800, text.length * 160));

      utter.onend = () => {
        clearTimeout(safetyTimer);
        finish();
      };
      utter.onerror = () => {
        clearTimeout(safetyTimer);
        finish();
      };

      window.speechSynthesis.speak(utter);
    });
  }
}

export const audioEngine = new AudioEngine();

// --- Forgiving Phonetic Similarity Scorer for 7yo Pronunciation ---
function normalizeItalian(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip accents
    .replace(/^(il|lo|la|i|gli|le)\s+/i, '')
    .replace(/^l['’]\s*/i, '')
    .replace(/[^a-z]/g, '')
    // Collapse double consonants slightly for forgiving child comparison
    .replace(/(.)\1+/g, '$1');
}

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

export function evaluateChildPronunciation(
  spokenAlternatives: string[],
  targetRootWord: string,
  targetFullWord: string
): { score: number; tier: 'great' | 'good' | 'encouraging'; matchedText: string } {
  if (!spokenAlternatives.length || spokenAlternatives.every((s) => !s.trim())) {
    return { score: 65, tier: 'encouraging', matchedText: '' };
  }

  const normTarget = normalizeItalian(targetRootWord);
  const normFull = normalizeItalian(targetFullWord);
  let bestScore = 0;
  let bestTranscript = spokenAlternatives[0] || '';

  for (const raw of spokenAlternatives) {
    const words = raw.split(/\s+/);
    const candidates = [raw, ...words];
    for (const cand of candidates) {
      const normCand = normalizeItalian(cand);
      if (!normCand) continue;
      if (normCand === normTarget || normCand === normFull || raw.toLowerCase().includes(targetRootWord.toLowerCase())) {
        return { score: 100, tier: 'great', matchedText: raw };
      }
      const dist = Math.min(levenshtein(normCand, normTarget), levenshtein(normCand, normFull));
      const maxLen = Math.max(normTarget.length, normCand.length, 1);
      const sim = Math.round(Math.max(0, (1 - dist / maxLen) * 100));
      if (sim > bestScore) {
        bestScore = sim;
        bestTranscript = raw;
      }
    }
  }

  if (bestScore >= 72) return { score: bestScore, tier: 'great', matchedText: bestTranscript };
  if (bestScore >= 45) return { score: bestScore, tier: 'good', matchedText: bestTranscript };
  return { score: Math.max(bestScore, 50), tier: 'encouraging', matchedText: bestTranscript };
}

// --- Combined Microphone Recorder + Optional SpeechRecognition Session ---
export interface RecordingSessionResult {
  audioUrl: string;
  audioBlob: Blob;
  transcripts: string[];
}

export interface ActiveRecordingSession {
  stop: () => Promise<RecordingSessionResult>;
  cancel: () => void;
}

export async function startVoiceCapture(
  onLevel?: (level: number) => void,
  enableSpeechRecognition = true
): Promise<ActiveRecordingSession> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  // Live audio level meter
  let animFrame = 0;
  let audioCtx: AudioContext | null = null;
  if (onLevel) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = Math.min(100, Math.round((sum / data.length) * 1.4));
        onLevel(avg);
        animFrame = requestAnimationFrame(tick);
      };
      tick();
    }
  }

  const chunks: BlobPart[] = [];
  const recorder = new MediaRecorder(stream);
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  // Optional parallel Web Speech Recognition (it-IT)
  const transcripts: string[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let recognition: any = null;
  if (enableSpeechRecognition && typeof window !== 'undefined') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        recognition = new SpeechRec();
        recognition.lang = 'it-IT';
        recognition.interimResults = true;
        recognition.maxAlternatives = 4;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onresult = (event: any) => {
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            for (let j = 0; j < res.length; j++) {
              if (res[j]?.transcript) {
                transcripts.push(res[j].transcript.trim());
              }
            }
          }
        };
        recognition.onerror = () => {};
        recognition.start();
      } catch {
        recognition = null;
      }
    }
  }

  recorder.start();

  const cleanup = () => {
    if (animFrame) cancelAnimationFrame(animFrame);
    if (audioCtx) audioCtx.close().catch(() => {});
    stream.getTracks().forEach((t) => t.stop());
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    }
  };

  return {
    stop: () =>
      new Promise<RecordingSessionResult>((resolve) => {
        recorder.onstop = () => {
          cleanup();
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          const url = URL.createObjectURL(blob);
          resolve({
            audioUrl: url,
            audioBlob: blob,
            transcripts: Array.from(new Set(transcripts)),
          });
        };
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          cleanup();
          const blob = new Blob(chunks, { type: 'audio/webm' });
          resolve({ audioUrl: URL.createObjectURL(blob), audioBlob: blob, transcripts: [] });
        }
      }),
    cancel: () => {
      if (recorder.state !== 'inactive') {
        recorder.onstop = null;
        recorder.stop();
      }
      cleanup();
    },
  };
}
