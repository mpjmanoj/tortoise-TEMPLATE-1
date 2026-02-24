import React from 'react';

const TICKER_TEXT = "PROTECTING THE INDIAN STAR TORTOISE • HABITAT PRESERVATION • END ILLEGAL TRADE • SSTCN • RSTPC • TREE FOUNDATION • DAKSHIN FOUNDATION • SAHYADRI NISARGA MITRA • WILDLIFE TRUST OF INDIA • ";

export const MovingTicker: React.FC = () => {
  return (
    <div className="w-full bg-forest-night/80 backdrop-blur-md overflow-hidden py-5 flex items-center border-y border-white/5 select-none relative z-30">
      <div className="marquee-content flex whitespace-nowrap">
        {/* Repeat text to ensure continuous flow */}
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-gold-primary font-sans font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs px-8">
            {TICKER_TEXT}
          </span>
        ))}
      </div>

      <style>{`
        .marquee-content {
          animation: marquee 60s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .marquee-content:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};
