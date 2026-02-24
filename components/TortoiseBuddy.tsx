import React from 'react';
import { Turtle } from 'lucide-react';

interface TortoiseBuddyProps {
    mood: 'neutral' | 'happy' | 'sad';
}

export const TortoiseBuddy: React.FC<TortoiseBuddyProps> = ({ mood }) => {
    const moodConfig = {
        neutral: {
            color: 'text-gold-header/20',
            animation: '',
            glow: 'drop-shadow(0 0 8px rgba(245,235,211,0.2))',
            emoji: null,
        },
        happy: {
            color: 'text-gold-primary',
            animation: 'animate-bounce',
            glow: 'drop-shadow(0 0 12px rgba(194,161,74,0.6))',
            emoji: '🌿',
        },
        sad: {
            color: 'text-gold-earth/50',
            animation: 'animate-pulse',
            glow: 'drop-shadow(0 0 12px rgba(138,110,47,0.4)) grayscale(0.3)',
            emoji: null,
        },
    };

    const cfg = moodConfig[mood];

    return (
        <div className="fixed top-4 right-4 z-50 pointer-events-none select-none">
            {/* Ground/Perch */}
            <div className="absolute top-8 right-0 flex flex-col gap-[3px]">
                <div className="w-20 h-[5px] bg-gold-earth/20 rounded-full" />
                <div className="w-14 h-[4px] bg-forest-alt/60 rounded-full ml-2 mt-1" />
            </div>


            {/* Mood emoji above */}
            {cfg.emoji && (
                <div className="absolute -top-4 right-6 text-2xl animate-bounce">{cfg.emoji}</div>
            )}

            {/* Tortoise (Turtle icon) */}
            <div
                className={`${cfg.color} ${cfg.animation} transition-all duration-500`}
                style={{ filter: cfg.glow }}
            >
                <Turtle size={80} strokeWidth={1} />
            </div>

            {/* Flower decoration */}
            <div className="absolute -top-1 right-2 text-base opacity-40">🌵</div>
        </div>
    );
};
