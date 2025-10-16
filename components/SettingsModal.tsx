import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import type { Theme } from '../types';

const themes: Theme[] = ['Deep Focus', 'Cozy Cafe', 'Ocean Calm'];
const themeColors: Record<Theme, string> = {
    'Deep Focus': 'bg-slate-800',
    'Cozy Cafe': 'bg-amber-800',
    'Ocean Calm': 'bg-teal-600',
};


const SettingsModal: React.FC = () => {
    const { settings, updateSettings, toggleSettingsModal } = useStore();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? checked : type === 'number' ? Number(value) : value;
        updateSettings({ [name]: val });
    };

    const handleThemeChange = (theme: Theme) => {
        updateSettings({ theme });
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={toggleSettingsModal}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-slate-800 text-white rounded-2xl p-6 sm:p-8 w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Settings</h2>
                    <button onClick={toggleSettingsModal} className="p-1 rounded-full hover:bg-white/10">
                        <i className="fa-solid fa-times w-6 h-6"></i>
                    </button>
                </div>
                
                <div className="space-y-6 divide-y divide-white/10">
                    <div className="pt-4 first:pt-0">
                        <h3 className="text-lg font-semibold mb-2">Timer Durations (minutes)</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <label className="flex flex-col">
                                <span className="text-sm mb-1 opacity-70">Focus</span>
                                <input type="number" name="focusTime" value={settings.focusTime} onChange={handleChange} className="p-2 rounded-lg bg-white/10 border-transparent focus:ring-2 focus:ring-white"/>
                            </label>
                            <label className="flex flex-col">
                                <span className="text-sm mb-1 opacity-70">Short Break</span>
                                <input type="number" name="shortBreak" value={settings.shortBreak} onChange={handleChange} className="p-2 rounded-lg bg-white/10 border-transparent focus:ring-2 focus:ring-white"/>
                            </label>
                            <label className="flex flex-col">
                                <span className="text-sm mb-1 opacity-70">Long Break</span>
                                <input type="number" name="longBreak" value={settings.longBreak} onChange={handleChange} className="p-2 rounded-lg bg-white/10 border-transparent focus:ring-2 focus:ring-white"/>
                            </label>
                        </div>
                    </div>
                    
                    <div className="pt-6">
                        <h3 className="text-lg font-semibold mb-3">Theme</h3>
                        <div className="flex gap-4">
                            {themes.map(theme => (
                                <button key={theme} onClick={() => handleThemeChange(theme)} className={`flex-1 p-3 rounded-lg flex items-center justify-center gap-2 transition-all ${settings.theme === theme ? 'ring-2 ring-white' : 'hover:opacity-80'}`}>
                                    <span className={`w-6 h-6 rounded-full ${themeColors[theme]}`}></span>
                                    <span>{theme.split(' ')[0]}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-6">
                        <h3 className="text-lg font-semibold mb-3">Sound Effects</h3>
                        <div className="flex flex-col gap-4">
                           <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
                                <label htmlFor="soundEffectsEnabled" className="font-medium cursor-pointer">Enable Sounds</label>
                                <input 
                                    type="checkbox" 
                                    id="soundEffectsEnabled" 
                                    name="soundEffectsEnabled"
                                    checked={settings.soundEffectsEnabled}
                                    onChange={handleChange}
                                    className="w-5 h-5 accent-white/50 rounded-md bg-transparent border-white/30 focus:ring-2 focus:ring-white/50 cursor-pointer"
                                />
                           </div>
                            <label className="flex flex-col">
                                <span className="text-sm mb-1 opacity-70">Volume</span>
                                 <input
                                    type="range"
                                    name="soundEffectsVolume"
                                    min="0"
                                    max="1"
                                    step="0.05"
                                    value={settings.soundEffectsVolume}
                                    onChange={handleChange}
                                    disabled={!settings.soundEffectsEnabled}
                                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                            </label>
                        </div>
                    </div>
                </div>

                 <button onClick={toggleSettingsModal} className="mt-8 w-full py-3 bg-white/20 hover:bg-white/30 rounded-lg font-bold transition-colors">
                    Done
                </button>
            </motion.div>
        </motion.div>
    );
};

export default SettingsModal;