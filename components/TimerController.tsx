// Created for TXA Focus Hub
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import type { Mode, Theme } from '../types';

// Sound files from Google's Assistant Sound Library (reliable and CORS-friendly)
const startSoundFile = 'https://actions.google.com/sounds/v1/ui/ui_tap_forward.ogg';
const pauseSoundFile = 'https://actions.google.com/sounds/v1/ui/ui_tap_back.ogg';
const completeSoundFile = 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg';


const modeDisplayNames: Record<Mode, string> = {
  focus: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
};

const themeAccentColors: Record<Theme, { gradient: { from: string; to: string } }> = {
    'Deep Focus': {
        gradient: { from: '#22d3ee', to: '#06b6d4' } // cyan-400 to cyan-500
    },
    'Cozy Cafe': {
        gradient: { from: '#fdba74', to: '#f97316' } // orange-300 to orange-500
    },
    'Ocean Calm': {
        gradient: { from: '#a5f3fc', to: '#67e8f9' } // cyan-200 to cyan-300
    }
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const renderTicks = () => {
    const ticks = [];
    for (let i = 0; i < 60; i++) {
      const isMajorTick = i % 5 === 0;
      ticks.push(
        <line
          key={`tick-${i}`}
          x1="50"
          y1="4"
          x2="50"
          y2={isMajorTick ? "8" : "6"}
          transform={`rotate(${i * 6}, 50, 50)`}
          className={isMajorTick ? "stroke-white/40" : "stroke-white/20"}
          strokeWidth={isMajorTick ? "0.75" : "0.5"}
        />
      );
    }
    return ticks;
};


const TimerController: React.FC = () => {
    const { timeLeft, timerRunning, toggleTimer, mode, settings, resetTimer, switchMode, focusSessionsInCycle } = useStore();
    const { theme } = settings;

    const startAudioRef = useRef<HTMLAudioElement | null>(null);
    const pauseAudioRef = useRef<HTMLAudioElement | null>(null);
    const completeAudioRef = useRef<HTMLAudioElement | null>(null);
    const prevTimerRunningRef = useRef(timerRunning);
    const prevModeRef = useRef(mode);

    useEffect(() => {
        startAudioRef.current = new Audio(startSoundFile);
        pauseAudioRef.current = new Audio(pauseSoundFile);
        completeAudioRef.current = new Audio(completeSoundFile);
    }, []);

    useEffect(() => {
        const volume = settings.soundEffectsVolume;
        if (startAudioRef.current) startAudioRef.current.volume = volume;
        if (pauseAudioRef.current) pauseAudioRef.current.volume = volume;
        if (completeAudioRef.current) completeAudioRef.current.volume = volume;
    }, [settings.soundEffectsVolume]);

    useEffect(() => {
        const prevTimerRunning = prevTimerRunningRef.current;
        if (settings.soundEffectsEnabled) {
            if (!prevTimerRunning && timerRunning) {
                startAudioRef.current?.play().catch(e => console.error("Error playing start sound:", e));
            } else if (prevTimerRunning && !timerRunning && timeLeft > 0) {
                pauseAudioRef.current?.play().catch(e => console.error("Error playing pause sound:", e));
            }
        }
        prevTimerRunningRef.current = timerRunning;
    }, [timerRunning, timeLeft, settings.soundEffectsEnabled]);

    useEffect(() => {
        if (prevModeRef.current !== mode && settings.soundEffectsEnabled) {
             completeAudioRef.current?.play().catch(e => console.error("Error playing complete sound:", e));
        }
        prevModeRef.current = mode;
    }, [mode, settings.soundEffectsEnabled]);

    const totalTime = (mode === 'focus' ? settings.focusTime : mode === 'shortBreak' ? settings.shortBreak : settings.longBreak) * 60;
    const progress = totalTime > 0 ? (totalTime - timeLeft) / totalTime : 0;

    const isTimeLow = timeLeft <= 20 && timeLeft > 0 && mode === 'focus';
    const currentThemeColors = themeAccentColors[theme];

    const getNextMode = () => {
        if (mode === 'focus') {
            return (focusSessionsInCycle + 1) % 4 === 0 ? 'longBreak' : 'shortBreak';
        }
        return 'focus';
    };

    return (
        <div className="flex flex-col items-center text-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
                <svg className="absolute w-full h-full" viewBox="0 0 100 100">
                    <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor={currentThemeColors.gradient.from} />
                            <stop offset="100%" stopColor={currentThemeColors.gradient.to} />
                        </linearGradient>
                        <linearGradient id="lowTimeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#fde047" /> 
                            <stop offset="100%" stopColor="#facc15" />
                        </linearGradient>
                    </defs>

                    {/* Background Ring */}
                    <circle
                        className="text-white/10"
                        strokeWidth="4" cx="50" cy="50" r="46" fill="transparent"
                    />

                    {/* Tick Marks */}
                    <g>{renderTicks()}</g>

                    {/* Pulsing glow when timer is active */}
                     <motion.circle
                        className="text-white"
                        strokeWidth="4" cx="50" cy="50" r="46" fill="transparent"
                        stroke="url(#progressGradient)"
                        animate={{ opacity: timerRunning ? [0.1, 0.35, 0.1] : 0 }}
                        transition={timerRunning ? { duration: 2.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.5 }}
                    />
                    {/* Progress Arc */}
                    <motion.path
                        d="M 50,4 A 46,46 0 1 1 49.99,4"
                        fill="none"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: progress }}
                        transition={{ duration: 0.5, ease: "linear" }}
                        stroke={isTimeLow ? "url(#lowTimeGradient)" : "url(#progressGradient)"}
                    />
                    {/* Progress Thumb */}
                    <motion.g
                        initial={{ rotate: -90 }}
                        animate={{ rotate: -90 + progress * 360 }}
                        transition={{ duration: 0.5, ease: "linear" }}
                        style={{ transformOrigin: "50% 50%" }}
                    >
                        <circle
                            cx="50"
                            cy="4"
                            r="4"
                            fill={isTimeLow ? "#facc15" : "white"}
                        />
                    </motion.g>
                </svg>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={mode}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="z-10"
                    >
                        <motion.h1 
                            className="text-6xl sm:text-7xl font-bold tracking-tighter"
                            animate={{ color: isTimeLow ? '#facc15' : 'inherit' }}
                            transition={{ duration: 0.3 }}
                        >
                            {formatTime(timeLeft)}
                        </motion.h1>
                        <p className="text-lg sm:text-xl uppercase tracking-widest mt-2">{modeDisplayNames[mode]}</p>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="flex items-center space-x-4 mt-8">
                 <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => resetTimer(false)} className="p-3 rounded-full hover:bg-white/10 transition-colors" aria-label="Reset Timer">
                    <i className="fa-solid fa-rotate-right w-6 h-6"></i>
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleTimer} 
                    className="bg-white text-slate-900 rounded-full w-24 h-24 sm:w-28 sm:h-28 text-2xl font-bold uppercase tracking-wider shadow-lg"
                >
                    {timerRunning ? 'Pause' : 'Start'}
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => switchMode(getNextMode())} className="p-3 rounded-full hover:bg-white/10 transition-colors" aria-label="Skip to next session">
                    <i className="fa-solid fa-forward-step w-6 h-6"></i>
                </motion.button>
            </div>
             <button onClick={() => resetTimer(true)} className="mt-6 text-sm opacity-70 hover:opacity-100 transition-opacity">
                Reset & Clear Tasks
            </button>
        </div>
    );
};

export default TimerController;