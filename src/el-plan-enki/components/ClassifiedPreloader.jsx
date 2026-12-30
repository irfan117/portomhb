import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DaliMaskSvg } from "./DaliMaskSvg";

export function ClassifiedPreloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("Menyiapkan operasi...");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const messages = [
      "Menyiapkan operasi...",
      "Mengakses berkas intelijen...",
      "Memverifikasi sembilan identitas...",
      "Mendeteksi anomali biometrik...",
      "ACCESS GRANTED // EL PLAN ENKI"
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 8;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setStatusMessage(messages[4]);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 450);
        }, 500);
      } else {
        const msgIndex = Math.min(
          Math.floor((currentProgress / 100) * (messages.length - 1)),
          messages.length - 2
        );
        setStatusMessage(messages[msgIndex]);
      }
      setProgress(currentProgress);
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[99999] bg-[#101010] flex flex-col items-center justify-center p-6 text-[#E9DFC9] select-none"
        >
          {/* Ambient red laser glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#A71920]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Mask Symbol */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <DaliMaskSvg className="w-20 h-24" glow={true} />
          </motion.div>

          {/* Codename Title */}
          <div className="text-center mb-6">
            <h1 className="text-4xl sm:text-5xl font-mono tracking-[0.25em] text-[#A71920] font-black uppercase drop-shadow-[0_0_12px_rgba(167,25,32,0.6)]">
              EL PLAN ENKI
            </h1>
            <p className="text-xs font-mono tracking-widest text-[#89847D] uppercase mt-1">
              THE ONE-MAN OPERATION // PERSONNEL CLEARANCE 001
            </p>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full max-w-sm border border-[#A71920]/40 p-1 bg-[#1B1B1B]/80 mb-3 shadow-[0_0_15px_rgba(167,25,32,0.2)]">
            <motion.div
              className="h-2 bg-gradient-to-r from-[#620c10] via-[#A71920] to-[#ff3b45]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.15 }}
            />
          </div>

          {/* Telemetry Status Line */}
          <div className="w-full max-w-sm flex items-center justify-between text-[11px] font-mono text-[#89847D]">
            <span className="truncate pr-2 text-[#E9DFC9]">
              {statusMessage}
            </span>
            <span className="text-[#A71920] font-bold">
              {progress}%
            </span>
          </div>

          {/* Quick Skip Button for instant access */}
          <button
            onClick={() => {
              setIsDone(true);
              if (onFinish) onFinish();
            }}
            type="button"
            className="mt-8 text-[10px] font-mono tracking-widest text-[#89847D] hover:text-[#E9DFC9] underline cursor-pointer"
          >
            [ LEWATI PRELOADER // BYPASS ENCRYPTION ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
