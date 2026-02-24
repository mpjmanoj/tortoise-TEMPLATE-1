import React, { useState } from 'react';

interface FlipCardProps {
    title: string;
    description: string;
    number: string;
    icon: React.ReactNode;
    illustration?: React.ReactNode;
}

export const FlipCard: React.FC<FlipCardProps> = ({ title, description, number, icon, illustration }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="group perspective-1000 w-full h-[400px] cursor-pointer"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>

                {/* Front Side */}
                <div className="absolute inset-0 backface-hidden bg-forest-card border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-2xl">
                    <div className="flex justify-between items-start relative z-10">
                        <div className="w-10 h-10 rounded-full border border-gold-primary/20 flex items-center justify-center text-gold-primary">
                            {icon}
                        </div>
                        <span className="text-4xl font-display font-medium text-gold-primary/10 select-none">
                            {number}
                        </span>
                    </div>

                    {/* Centered Illustration */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-12">
                        <div className="w-full h-full flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">
                            {illustration}
                        </div>
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-xl font-display font-medium text-gold-header tracking-tight mb-2 group-hover:text-gold-primary transition-colors">
                            {title}
                        </h3>
                        <div className="w-8 h-px bg-gold-primary/50 group-hover:w-full transition-all duration-500" />
                    </div>

                    {/* Decorative subtle texture */}
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 backface-hidden bg-gold-header p-8 flex flex-col justify-center rotate-y-180">
                    <div className={`space-y-4 transition-all duration-500 delay-100 ${isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <h3 className="text-xl font-display font-medium text-forest-night uppercase tracking-tight">
                            {title}
                        </h3>
                        <p className="text-forest-night/80 font-sans text-sm leading-relaxed">
                            {description}
                        </p>

                        <div className="mt-8">
                            <button className="text-[10px] font-medium uppercase tracking-widest text-forest-night border-b border-forest-night/20 pb-1 hover:text-gold-earth hover:border-gold-earth transition-colors">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
        </div>
    );
};
