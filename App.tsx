// Created for TXA Focus Hub
import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from './store/useStore';
import TimerController from './components/TimerController';
import TaskList from './components/TaskList';
import Soundboard from './components/Soundboard';
import SettingsModal from './components/SettingsModal';
import DashboardModal from './components/DashboardModal';
import Footer from './components/Footer';
import type { Theme } from './types';

const themeClasses: Record<Theme, string> = {
    'Deep Focus': 'bg-slate-900 text-slate-100',
    'Cozy Cafe': 'bg-amber-900 text-amber-100',
    'Ocean Calm': 'bg-teal-700 text-teal-50',
};

const App: React.FC = () => {
    const {
        isSettingsModalOpen,
        isDashboardModalOpen,
        toggleSettingsModal,
        toggleDashboardModal,
        settings,
        toggleTimer,
        tick,
        timerRunning
    } = useStore();
    
    useEffect(() => {
        if (Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            tick();
        }, 1000);
        return () => clearInterval(interval);
    }, [tick]);

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (event.code === 'Space' && !(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
            event.preventDefault();
            toggleTimer();
        }
    }, [toggleTimer]);
    
    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);
    
    return (
        <main className={`flex flex-col items-center justify-between min-h-screen p-4 sm:p-8 transition-colors duration-500 ${themeClasses[settings.theme]}`}>
            <div className="absolute top-4 right-4 flex gap-2">
                <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleDashboardModal} 
                    className="p-2 rounded-full hover:bg-white/10 transition-colors" 
                    aria-label="Open Dashboard"
                >
                    <i className="fa-solid fa-chart-bar w-5 h-5"></i>
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleSettingsModal} 
                    className="p-2 rounded-full hover:bg-white/10 transition-colors" 
                    aria-label="Open Settings"
                >
                    <i className="fa-solid fa-cog w-5 h-5"></i>
                </motion.button>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-grow w-full max-w-xl mx-auto">
                <TimerController />
                <TaskList />
            </div>

            <Soundboard />
            
            <Footer />

            <AnimatePresence>
                {isSettingsModalOpen && <SettingsModal />}
                {isDashboardModalOpen && <DashboardModal />}
            </AnimatePresence>
        </main>
    );
};

export default App;