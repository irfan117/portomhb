import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function AudioEngine({ setCursorState }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const droneNodesRef = useRef(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContext();
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  const startTensionDrone = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Create cinematic low-frequency ambient drone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gainNode = ctx.createGain();

    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(55, ctx.currentTime); // Low A1

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(55.4, ctx.currentTime); // Slight detune for pulsing tension

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(140, ctx.currentTime); // Deep warm rumble

    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 3); // Very subtle background volume

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start();
    osc2.start();

    droneNodesRef.current = { osc1, osc2, gainNode };
    setIsPlaying(true);
  };

  const stopTensionDrone = () => {
    if (droneNodesRef.current && audioCtxRef.current) {
      const { osc1, osc2, gainNode } = droneNodesRef.current;
      const ctx = audioCtxRef.current;
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1);
      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
        } catch {
          // ignore
        }
        droneNodesRef.current = null;
      }, 1000);
    }
    setIsPlaying(false);
  };

  const toggleAudio = () => {
    if (isPlaying) {
      stopTensionDrone();
    } else {
      startTensionDrone();
    }
  };

  // Play subtle mechanical keyclick on demand
  const playClick = React.useCallback(() => {
    if (!isPlaying || !audioCtxRef.current) return;
    try {
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // ignore
    }
  }, [isPlaying]);

  useEffect(() => {
    window.__elPlanEnkiPlayClick = playClick;
    return () => {
      delete window.__elPlanEnkiPlayClick;
      if (droneNodesRef.current) {
        stopTensionDrone();
      }
    };
  }, [playClick]);

  return (
    <button
      onClick={toggleAudio}
      onMouseEnter={() => setCursorState?.("audio")}
      onMouseLeave={() => setCursorState?.("default")}
      type="button"
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#A71920]/40 bg-[#101010]/90 hover:bg-[#1B1B1B] text-xs font-mono text-[#E9DFC9] transition-all duration-200 cursor-pointer shadow-lg hover:border-[#A71920]"
      title={isPlaying ? "Mute Ambient Tension Audio" : "Play Ambient Tension Audio"}
    >
      {isPlaying ? (
        <>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A71920] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff3b45]"></span>
          </span>
          <Volume2 className="w-3.5 h-3.5 text-[#ff3b45]" />
          <span className="text-[10px] tracking-widest text-[#ff3b45] uppercase">AUDIO ACTIVE</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
          <span className="text-[10px] tracking-widest text-zinc-400 uppercase">AMBIENCE OFF</span>
        </>
      )}
    </button>
  );
}
