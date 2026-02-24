import React, { useState, useRef } from 'react';
import { UserData } from '../types';
import { Poster } from './Poster';
import { Download, Share2, RefreshCw, CheckCircle, Loader2 } from 'lucide-react';

interface SuccessProps {
  userData: UserData;
  onReset: () => void;
}

export const Success: React.FC<SuccessProps> = ({ userData, onReset }) => {
  const posterRef = useRef<HTMLDivElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const generateImageBlob = async (): Promise<Blob | null> => {
    if (!posterRef.current || !(window as any).html2canvas) return null;
    try {
      const elementToCapture = posterRef.current;
      const clone = elementToCapture.cloneNode(true) as HTMLElement;
      const name = userData.fullName || 'Guardian';
      clone.style.position = 'fixed';
      clone.style.top = '-10000px';
      clone.style.left = '-10000px';
      clone.style.width = '800px';
      clone.style.height = `${(800 * 1600) / 1080}px`;
      clone.style.transform = 'none';
      clone.style.margin = '0';
      clone.style.boxShadow = 'none';
      clone.style.borderRadius = '0';
      const nameElement = clone.querySelector('h2') as HTMLElement;
      const nameContainer = nameElement?.parentElement as HTMLElement;
      if (nameElement && nameContainer) {
        nameElement.style.fontSize = (name.length > 20) ? '38px' : (name.length > 13) ? '50px' : '64px';
        nameElement.style.whiteSpace = 'nowrap';
        nameElement.style.fontWeight = '600';
        nameElement.style.textAlign = 'center';
        nameContainer.style.width = '100%';
        nameContainer.style.left = '0';
        nameContainer.style.top = '52%';
      }
      document.body.appendChild(clone);
      await new Promise(resolve => setTimeout(resolve, 100));
      const canvas = await (window as any).html2canvas(clone, {
        scale: 2,
        useCORS: true,
        backgroundColor: null
      });
      document.body.removeChild(clone);
      return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    } catch (err) {
      console.error('Error generating image:', err);
      const clone = document.body.lastElementChild;
      if (clone && (clone as HTMLElement).style?.top === '-10000px') {
        document.body.removeChild(clone);
      }
      return null;
    }
  };

  const handleDownload = async () => {
    setIsProcessing(true);
    const blob = await generateImageBlob();
    if (blob) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Tortoise_Guardian_${userData.fullName.replace(/\s+/g, '_')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    setIsProcessing(false);
  };

  const handleShare = async () => {
    setIsProcessing(true);
    const blob = await generateImageBlob();
    if (blob) {
      const file = new File([blob], 'tortoise_guardian.png', { type: 'image/png' });
      if (navigator.share) {
        try {
          await navigator.share({
            files: [file],
            title: 'Tortoise Guardian Certificate',
            text: `🐢 I scored ${userData.score}/20 on the Tortoise Conservation Quiz! Join the movement. #TortoiseGuardians`,
          });
        } catch (err) {
          console.log('Share aborted', err);
        }
      } else {
        alert('Sharing not supported on this browser. Downloading instead.');
        handleDownload();
      }
    }
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-forest-night pt-24 pb-16 px-4 flex flex-col items-center relative overflow-hidden">
      {/* Architectural Frame */}
      <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

      <div className="w-full max-w-lg flex flex-col items-center text-center animate-fade-in relative z-10">

        <button
          onClick={onReset}
          className="self-start mb-6 text-gold-soft/60 hover:text-gold-primary font-sans text-sm flex items-center gap-2 transition-colors uppercase tracking-widest font-medium"
        >
          ← Back to Home
        </button>

        <div className="w-20 h-20 bg-gold-primary/10 rounded-full flex items-center justify-center mb-6 border border-gold-primary/20 shadow-[0_0_20px_rgba(194,161,74,0.1)]">
          <CheckCircle size={36} className="text-gold-primary" />
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-medium text-gold-header mb-3 leading-tight">
          Guardian Certified
        </h1>
        <p className="font-sans text-gold-soft/60 mb-2 text-sm tracking-wide uppercase">
          Thank you, <span className="font-medium text-gold-header">{userData.fullName}</span>
        </p>
        <p className="font-serif italic text-gold-soft/80 mb-10 text-lg">
          You scored <span className="font-medium text-gold-primary not-italic">{userData.score} / 20</span> and earned your <br />official Guardian Certificate.
        </p>


        {/* Poster with ref for capture */}
        <div className="relative mb-12 w-full max-w-[350px] shadow-2xl rounded-none overflow-hidden border border-white/5 bg-forest-card p-1">
          <div ref={posterRef} className="px-0">
            <Poster userData={userData} />
          </div>
          {isProcessing && (
            <div className="absolute inset-0 bg-forest-night/80 backdrop-blur-sm flex items-center justify-center z-20">
              <div className="flex flex-col items-center">
                <Loader2 className="w-8 h-8 text-gold-primary animate-spin mb-3" />
                <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-gold-primary uppercase">Seal of Approval...</span>
              </div>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="w-full space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleDownload}
              disabled={isProcessing}
              className="flex-1 py-4 bg-gold-primary text-forest-night font-display font-medium rounded-sm flex items-center justify-center gap-3 hover:bg-gold-soft transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
            >
              <Download size={20} /> Download
            </button>
            <button
              onClick={handleShare}
              disabled={isProcessing}
              className="flex-1 py-4 border border-gold-primary/30 text-gold-primary font-display font-medium rounded-sm flex items-center justify-center gap-3 hover:bg-gold-primary/10 transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
            >
              <Share2 size={20} /> Share
            </button>
          </div>
          <button
            onClick={onReset}
            className="w-full py-4 text-gold-soft/40 font-sans font-medium text-[10px] tracking-[0.3em] uppercase hover:text-gold-primary flex items-center justify-center gap-3 mt-4 transition-all"
          >
            <RefreshCw size={14} /> Start New Mission
          </button>
        </div>
      </div>
    </div>
  );
};