import React from 'react';
import { UserData } from '../types';

interface PosterProps {
  id?: string;
  userData: UserData;
  className?: string;
}

export const Poster: React.FC<PosterProps> = ({ id, userData, className = '' }) => {
  const name = userData.fullName || 'Guardian';
  const score = userData.score ?? 0;

  return (
    <div
      id={id || 'certificate-visual'}
      className={`relative aspect-[1080/1600] bg-white overflow-hidden text-gray-900 mx-auto shadow-sm ${className}`}
    >
      {/* Layer 1: Background Image */}
      <img
        src="/assets/poster.png"
        className="absolute inset-0 w-full h-full object-cover"
        alt="Certificate background"
      />

      {/* Layer 2: User Photo */}
      <div
        className="absolute rounded-full overflow-hidden z-20 flex items-center justify-center border-[6px] border-gold-primary shadow-[0_0_40px_rgba(194,161,74,0.3)]"
        style={{ left: '26.4%', top: '28%', width: '47.2%', aspectRatio: '1/1' }}
      >
        {userData.photo ? (
          <img src={userData.photo} className="w-full h-full object-cover" alt="User photo" />
        ) : (
          <div className="w-full h-full bg-forest-alt flex items-center justify-center text-4xl">📷</div>
        )}
      </div>

      {/* Layer 3: User Name */}
      <div
        className="absolute z-30 flex items-center justify-center w-full"
        style={{ top: '52%', left: 0 }}
      >
        <h2
          className="font-display font-medium tracking-tight text-forest-night text-center px-4"
          style={{
            fontSize: name.length > 20 ? '2.5rem' : '3.5rem',
            lineHeight: 1.1,
          }}
        >
          {name}
        </h2>
      </div>

      {/* Layer 4: Score Badge */}
      <div
        className="absolute z-30 flex items-center justify-center w-full"
        style={{ top: '63%', left: 0 }}
      >
        <div className="bg-forest-night/90 text-gold-primary text-[10px] font-sans font-bold tracking-[0.3em] uppercase border border-gold-primary/30 rounded-full px-8 py-3 shadow-xl">
          Guardian Score: {score} / 20
        </div>


      </div>

      {/* Layer 5: Tricolor stripe at bottom */}
      <div
        className="absolute z-30 w-full"
        style={{ bottom: '1.5%', height: '4px', left: 0, paddingLeft: '10%', paddingRight: '10%' }}
      >
        <div
          className="w-full h-full opacity-30 mix-blend-multiply"
          style={{ background: 'linear-gradient(to right, #FF9933, #FFFFFF, #138808)' }}
        />
      </div>

      {/* Layer 6: School / Org Logo */}
      <div
        className="absolute z-30 flex items-center justify-center"
        style={{ left: '18%', top: '85%', width: '24%', height: '5%' }}
      >
        <img src="/assets/vis_logo.png" className="w-full h-full object-contain" alt="Organization logo" />
      </div>
    </div>
  );
};