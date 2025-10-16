import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Sound {
    name: string;
    icon: string;
    file: string;
}

const sounds: Sound[] = [
    { name: 'Rain', icon: 'fa-cloud-showers-heavy', file: 'https://actions.google.com/sounds/v1/weather/rain_heavy.ogg' },
    { name: 'Cafe', icon: 'fa-mug-saucer', file: 'https://actions.google.com/sounds/v1/ambiences/coffee_shop.ogg' },
    { name: 'Waves', icon: 'fa-water', file: 'https://actions.google.com/sounds/v1/nature/ocean_waves.ogg' },
];

const SoundPlayer: React.FC<{ sound: Sound }> = ({ sound }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    return (
        <div className="flex flex-col items-center gap-2 p-4 bg-white/10 rounded-lg w-28 text-center">
            <audio ref={audioRef} src={sound.file} loop />
            <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay} 
                className={`text-3xl transition-colors ${isPlaying ? 'text-white' : 'text-white/40'}`}
            >
                <i className={`fa-solid ${sound.icon}`}></i>
            </motion.button>
            <span className="text-sm font-semibold">{sound.name}</span>
            <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
            />
        </div>
    );
};

const Soundboard: React.FC = () => {
    return (
        <div className="mt-auto pt-8">
            <div className="flex flex-wrap justify-center gap-4">
                {sounds.map((sound) => (
                    <SoundPlayer key={sound.name} sound={sound} />
                ))}
            </div>
        </div>
    );
};

export default Soundboard;