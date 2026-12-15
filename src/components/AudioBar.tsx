import React, { useState } from 'react';
import { Play, Pause, Volume2, Settings2 } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { useApp } from '../context/AppContext';
import { RefikSpeech } from '../services/refikSpeech';

export interface AudioBarProps {
  label: string;
  text: string;
  speechLang?: 'tr-TR' | 'en-US' | 'ar-SA';
  embeddedAudioId?: string;
  compact?: boolean;
  hideSpeed?: boolean;
}

let activeAudioEl: HTMLAudioElement | null = null;
let playbackGeneration = 0;
const stopListeners = new Set<() => void>();

export async function stopAllAudio(): Promise<void> {
  playbackGeneration += 1;
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore WebView speechSynthesis absence
    }
  }
  stopListeners.forEach((cb) => cb());

  const tasks: Array<Promise<unknown>> = [];
  if (Capacitor.isNativePlatform()) {
    tasks.push(RefikSpeech.stop().catch(() => undefined));
  }
  tasks.push(TextToSpeech.stop().catch(() => undefined));
  await Promise.all(tasks);
}

export function AudioBar({
  label,
  text,
  speechLang = 'tr-TR',
  embeddedAudioId,
  compact = false,
  hideSpeed = false,
}: AudioBarProps) {
  const { settings, updateSettings } = useApp();
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState('');

  React.useEffect(() => {
    const onStop = () => {
      setPlaying(false);
    };
    stopListeners.add(onStop);
    return () => {
      stopListeners.delete(onStop);
    };
  }, []);

  const speakWithFallback = async (myGen: number) => {
    // 1. Native Android RefikSpeech plugin (auto-handles engine init, Google TTS fallback, Media stream, chunking)
    if (Capacitor.isNativePlatform()) {
      try {
        await RefikSpeech.speak({
          text,
          lang: speechLang,
          rate: settings.audioSpeed,
        });
        if (playbackGeneration === myGen) {
          setPlaying(false);
        }
        return;
      } catch {
        if (playbackGeneration !== myGen) return;
      }
    }

    // 2. Capacitor community TTS plugin with locale fallback (tr-TR -> tr, ar-SA -> ar, en-US -> en)
    const langCandidates = [speechLang, speechLang.split('-')[0]];
    for (const candidate of langCandidates) {
      if (playbackGeneration !== myGen) return;
      try {
        await TextToSpeech.speak({
          text,
          lang: candidate,
          rate: settings.audioSpeed,
          pitch: 1.0,
          volume: 1.0,
        });
        if (playbackGeneration === myGen) {
          setPlaying(false);
        }
        return;
      } catch {
        // Try next candidate
      }
    }

    if (playbackGeneration !== myGen) return;

    // 3. Browser Web Speech API fallback (desktop / supported browsers)
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    ) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = speechLang;
        utter.rate = settings.audioSpeed;
        utter.onend = () => {
          if (playbackGeneration === myGen) setPlaying(false);
        };
        utter.onerror = () => {
          if (playbackGeneration === myGen) {
            setPlaying(false);
            setAudioError(
              settings.language === 'tr'
                ? 'Cihazda sesli okuma servisi bulunamadı.'
                : 'Speech engine unavailable on this device.'
            );
          }
        };
        window.speechSynthesis.speak(utter);
        return;
      } catch {
        // Fall through to helpful notice
      }
    }

    if (playbackGeneration === myGen) {
      setPlaying(false);
      setAudioError(
        settings.language === 'tr'
          ? 'Telefonunuzda Metin Okuma (TTS) sesi kapalı veya eksik. Aşağıdan ses ayarlarını açabilirsiniz.'
          : 'Text-to-Speech voice data is missing or disabled on this device.'
      );
    }
  };

  const handleToggle = async () => {
    if (playing) {
      await stopAllAudio();
      setPlaying(false);
      return;
    }

    setAudioError('');
    await stopAllAudio();
    const myGen = playbackGeneration;
    setPlaying(true);

    // Try embedded offline audio asset first when provided
    if (embeddedAudioId) {
      // 1. Native Android MediaPlayer directly from APK assets (100% immune to WebView autoplay/MIME quirks)
      if (Capacitor.isNativePlatform()) {
        try {
          await RefikSpeech.playAsset({
            assetPath: `public/audio/${embeddedAudioId}.mp3`,
            rate: settings.audioSpeed,
          });
          if (playbackGeneration === myGen) {
            setPlaying(false);
          }
          return;
        } catch {
          if (playbackGeneration !== myGen) return;
        }
      }

      // 2. HTML5 Audio fallback (web preview / browser)
      if (typeof Audio !== 'undefined') {
        try {
          const audio = new Audio(`/audio/${embeddedAudioId}.mp3`);
          audio.playbackRate = settings.audioSpeed;
          activeAudioEl = audio;
          audio.onended = () => {
            if (playbackGeneration === myGen) setPlaying(false);
          };
          audio.onerror = () => {
            activeAudioEl = null;
            if (playbackGeneration === myGen) {
              void speakWithFallback(myGen);
            }
          };
          await audio.play();
          return;
        } catch {
          activeAudioEl = null;
          if (playbackGeneration !== myGen) return;
        }
      }
    }

    await speakWithFallback(myGen);
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const next = speeds[(speeds.indexOf(settings.audioSpeed) + 1) % speeds.length];
    updateSettings({ audioSpeed: next });
    if (activeAudioEl) {
      activeAudioEl.playbackRate = next;
    }
  };

  return (
    <div className="w-full space-y-1.5">
      <div
        className={`flex w-full items-center justify-between gap-1.5 rounded-2xl border border-[var(--navy-border)] bg-[var(--bg-navy)] text-[var(--text-on-navy)] ${
          compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
        }`}
      >
        <button
          type="button"
          onClick={() => void handleToggle()}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <span
            className={`flex shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold)] text-[#0F1D3A] transition-transform active:scale-95 ${
              compact ? 'h-8 w-8' : 'h-9 w-9'
            }`}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
          </span>
          <span className="flex min-w-0 items-center gap-1.5 truncate text-xs font-bold">
            {playing ? (
              <span className="inline-flex h-3.5 shrink-0 items-end gap-0.5" aria-hidden="true">
                <span className="refik-eq-bar h-3 w-0.5 rounded-full bg-[var(--accent-gold)]" />
                <span
                  className="refik-eq-bar h-3.5 w-0.5 rounded-full bg-[var(--accent-gold)]"
                  style={{ animationDelay: '180ms' }}
                />
                <span
                  className="refik-eq-bar h-2.5 w-0.5 rounded-full bg-[var(--accent-gold)]"
                  style={{ animationDelay: '360ms' }}
                />
              </span>
            ) : (
              !compact && <Volume2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" />
            )}
            <span className="truncate">{label}</span>
          </span>
        </button>
        {!hideSpeed && (
          <button
            type="button"
            onClick={cycleSpeed}
            className="shrink-0 rounded-full bg-white/10 px-2 py-1 text-xs font-bold tabular-nums text-[var(--accent-gold)]"
          >
            {settings.audioSpeed}x
          </button>
        )}
      </div>
      {audioError && (
        <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-elevated)] px-3 py-1.5 text-[11px] text-[var(--text-secondary)]">
          <span>{audioError}</span>
          {Capacitor.isNativePlatform() && (
            <button
              type="button"
              onClick={() => void RefikSpeech.openTtsSettings().catch(() => undefined)}
              className="flex shrink-0 items-center gap-1 rounded-lg bg-[var(--bg-navy)] px-2 py-1 font-bold text-[var(--accent-gold)]"
            >
              <Settings2 className="h-3 w-3" />
              <span>{settings.language === 'tr' ? 'Ses Ayarları' : 'TTS Settings'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
