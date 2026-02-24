import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';

const OBSTACLE_TYPES = [
    { name: "Crows", icon: "🐦", danger: 25 },
    { name: "Feral Dog", icon: "🐕", danger: 30 },
    { name: "Dry Thorns", icon: "🌵", danger: 15 },
    { name: "Road Waste", icon: "🛞", danger: 20 },
];

interface Obstacle {
    id: number;
    x: number;
    y: number;
    type: typeof OBSTACLE_TYPES[0];
}

export const HatchlingGame: React.FC = () => {
    const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'WON' | 'LOST'>('IDLE');
    const [score, setScore] = useState(0);
    const [hatchlingY, setHatchlingY] = useState(50);
    const [obstacles, setObstacles] = useState<Obstacle[]>([]);
    const gameRef = useRef<HTMLDivElement>(null);
    const requestRef = useRef<number>();
    const lastTimeRef = useRef<number>();

    const hatchlingX = 15; // fixed percentage from left

    const startGame = () => {
        setGameState('PLAYING');
        setScore(0);
        setHatchlingY(50);
        setObstacles([]);
        lastTimeRef.current = performance.now();
        requestRef.current = requestAnimationFrame(gameLoop);
    };

    const gameLoop = useCallback((time: number) => {
        if (!lastTimeRef.current) lastTimeRef.current = time;
        const deltaTime = time - lastTimeRef.current;
        lastTimeRef.current = time;

        setObstacles(prev => {
            // Move obstacles
            let next = prev.map(o => ({ ...o, x: o.x - 0.3 * (deltaTime / 16) }));

            // Check collisions
            const collision = next.find(o =>
                Math.abs(o.x - hatchlingX) < 5 && Math.abs(o.y - hatchlingY) < 10
            );

            if (collision) {
                setGameState('LOST');
                return next;
            }

            // Remove off-screen
            next = next.filter(o => o.x > -10);

            // Spawn new
            if (Math.random() < 0.02 * (deltaTime / 16) && next.length < 5) {
                next.push({
                    id: Date.now() + Math.random(),
                    x: 110,
                    y: 20 + Math.random() * 60,
                    type: OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)]
                });
            }

            return next;
        });

        setScore(prev => {
            if (prev >= 100) {
                setGameState('WON');
                return 100;
            }
            return prev + 0.05 * (deltaTime / 16);
        });

        if (gameState === 'PLAYING') {
            requestRef.current = requestAnimationFrame(gameLoop);
        }
    }, [hatchlingY, gameState]);

    useEffect(() => {
        if (gameState !== 'PLAYING') {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            return;
        }
        requestRef.current = requestAnimationFrame(gameLoop);
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [gameState, gameLoop]);

    const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (gameState !== 'PLAYING' || !gameRef.current) return;

        let clientY: number;
        if ('touches' in e) {
            clientY = e.touches[0].clientY;
        } else {
            clientY = e.clientY;
        }

        const rect = gameRef.current.getBoundingClientRect();
        const y = ((clientY - rect.top) / rect.height) * 100;
        setHatchlingY(Math.max(10, Math.min(90, y)));
    };

    return (
        <section className="py-24 px-6 flex flex-col items-center relative overflow-hidden border-t border-white/5">
            {/* Architectural Frame */}
            <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

            <div className="max-w-4xl w-full space-y-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
                    <div className="space-y-2">
                        <h2 className="text-xs font-sans font-medium uppercase tracking-[0.4em] text-gold-primary">Mini Game</h2>
                        <h3 className="text-4xl font-display font-medium text-gold-header">Wilderness Run</h3>
                        <p className="text-earth-body/60 text-sm max-w-md">Guide the hatchling to the forest sanctuary. Move your mouse or touch to avoid invasive predators.</p>
                    </div>
                    <div className="text-right">
                        <div className="text-xs uppercase tracking-widest text-gold-soft/20 mb-1 font-medium">Progress to Sanctuary</div>
                        <div className="w-48 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-gold-primary transition-all duration-300 shadow-[0_0_10px_rgba(194,161,74,0.5)]" style={{ width: `${score}%` }} />
                        </div>
                    </div>
                </div>

                <div
                    ref={gameRef}
                    className="relative w-full h-[400px] bg-forest-alt border border-white/5 overflow-hidden cursor-none select-none touch-none rounded-sm"
                    onMouseMove={handleMove}
                    onTouchMove={handleMove}
                >
                    {/* Texture Overlay */}
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

                    {gameState === 'IDLE' && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-forest-night/80 backdrop-blur-sm">
                            <button
                                onClick={startGame}
                                className="px-12 py-4 bg-gold-primary text-forest-night font-medium uppercase tracking-[0.2em] text-sm hover:scale-110 transition-transform active:scale-95"
                            >
                                Start Recovery Mission
                            </button>
                        </div>
                    )}

                    {(gameState === 'WON' || gameState === 'LOST') && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-forest-night/90 backdrop-blur-md text-center p-8">
                            <h4 className="text-6xl font-display font-medium mb-4 italic text-gold-header">
                                {gameState === 'WON' ? 'Safe Sanctuary' : 'Fragile Journey'}
                            </h4>
                            <p className="text-earth-body/60 mb-8 max-w-sm font-sans">
                                {gameState === 'WON'
                                    ? "This hatchling reached the sanctuary! Your support helps millions more survive the wild."
                                    : "Predictable threats stopped the journey. Every year, thousands face this same fate in fragmented habitats."}
                            </p>
                            <button
                                onClick={startGame}
                                className="px-10 py-3 border border-gold-primary text-gold-primary font-medium uppercase tracking-widest text-xs hover:bg-gold-primary hover:text-forest-night transition-all"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Forest Glow (Right edge) */}
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-gold-primary/10 to-transparent pointer-events-none" />

                    {/* Hatchling */}
                    <div
                        className="absolute z-10 w-12 h-12 flex items-center justify-center transition-all duration-75 pointer-events-none"
                        style={{ left: `${hatchlingX}%`, top: `${hatchlingY}%`, transform: 'translate(-50%, -50%)' }}
                    >
                        <svg viewBox="0 0 24 24" className="w-full h-full text-gold-primary drop-shadow-[0_0_8px_rgba(194,161,74,0.5)]">
                            <path fill="currentColor" d="M12,2C11,2 10.1,2.8 10.1,3.8V5H7A2,2 0 0,0 5,7V17A2,2 0 0,0 7,19H17A2,2 0 0,0 19,17V7A2,2 0 0,0 17,5H13.9V3.8C13.9,2.8 13.1,2 12,2M12,3.3C12.3,3.3 12.6,3.6 12.6,3.8V5H11.4V3.8C11.4,3.6 11.7,3.3 12,3.3M7,6.3H17A0.7,0.7 0 0,1 17.7,7V17A0.7,0.7 0 0,1 17,17.7H7A0.7,0.7 0 0,1 6.3,17V7A0.7,0.7 0 0,1 7,6.3M12,8.3A1.5,1.5 0 0,0 10.5,9.8A1.5,1.5 0 0,0 12,11.3A1.5,1.5 0 0,0 13.5,9.8A1.5,1.5 0 0,0 12,8.3Z" />
                        </svg>
                    </div>

                    {/* Obstacles */}
                    {obstacles.map(o => (
                        <div
                            key={o.id}
                            className="absolute z-10 w-10 h-10 flex items-center justify-center text-2xl"
                            style={{ left: `${o.x}%`, top: `${o.y}%`, transform: 'translate(-50%, -50%)' }}
                        >
                            <span className="drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">{o.type.icon}</span>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-medium text-gold-soft/20">
                    <span>Inland Scrub</span>
                    <span className="text-gold-primary/40 italic font-serif">Towards Sanctuary ↓</span>
                    <span>Sanctuary Entrance</span>
                </div>
            </div>
        </section>
    );
};
