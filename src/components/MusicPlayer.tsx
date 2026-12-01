import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';

interface MusicPlayerProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

// Gentle pentatonic Bhupali raga frequencies (Sa Re Ga Pa Dha Sa') for built-in fallback
const BHUPALI_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66];

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ config, labels, language }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);

  const stopSynth = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  if (!config.audio.enabled) return null;

  const startSynthMelody = () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    // Soft Tanpura drone (Sa + Pa)
    const createDrone = (freq: number, gainVal: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = gainVal;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
    };
    createDrone(130.81, 0.018);
    createDrone(196.0, 0.012);

    const playPluck = () => {
      if (!ctxRef.current) return;
      const now = ctx.currentTime;
      const freq = BHUPALI_NOTES[noteIdxRef.current % BHUPALI_NOTES.length];
      noteIdxRef.current += 1;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    };

    playPluck();
    timerRef.current = window.setInterval(playPluck, 1250);
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
      return;
    }

    if (config.audio.src) {
      try {
        if (!audioRef.current) {
          audioRef.current = new Audio(config.audio.src);
          audioRef.current.loop = true;
          audioRef.current.volume = 0.45;
        }
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fall back gracefully to gentle synthesized raga notes if custom audio fails
      }
    }

    startSynthMelody();
    setIsPlaying(true);
  };

  const title = language === 'kn' ? config.audio.titleKn : config.audio.titleEn;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <button
        type="button"
        onClick={toggleMusic}
        title={title}
        aria-label={isPlaying ? labels.music.pause : labels.music.play}
        className="flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#FFF8F0]/95 backdrop-blur-md border-2 border-[#B58A45] shadow-[0_10px_28px_-8px_rgba(101,28,43,0.45)] text-[#651C2B] hover:border-[#8C2637] hover:bg-[#F8F0E5] transition-all cursor-pointer"
      >
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center text-[#FFF8F0] ${
            isPlaying ? 'bg-[#8C2637] animate-pulse' : 'bg-[#B64C55]'
          }`}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </span>
        <span className="hidden sm:flex flex-col items-start text-left">
          <span className="text-xs font-bold leading-tight text-[#8C2637] flex items-center gap-1">
            <Music className="w-3 h-3" />
            {isPlaying ? labels.music.pause : labels.music.play}
          </span>
          <span className="text-[10px] text-[#4A302C]/75 leading-tight">{title}</span>
        </span>
      </button>
    </div>
  );
};
