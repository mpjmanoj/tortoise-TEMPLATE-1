import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { MovingTicker } from './MovingTicker';

interface HeroProps {
  onStart: () => void;
}
// ... (skipping unchanged code for brevity in thought, but I must match exactly)

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const frameCount = 40;
  const currentFrame = (index: number) =>
    `/assets/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setIsLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const ctx = gsap.context(() => {
      // Set canvas size
      const setCanvasSize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        renderFrame(0);
      };

      const renderFrame = (index: number) => {
        if (images[index]) {
          const img = images[index];
          const canvasAspect = canvas.width / canvas.height;
          const imgAspect = img.width / img.height;

          let drawWidth, drawHeight, offsetX, offsetY;

          if (canvasAspect > imgAspect) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgAspect;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
          } else {
            drawWidth = canvas.height * imgAspect;
            drawHeight = canvas.height;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
          }

          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
      };

      window.addEventListener('resize', setCanvasSize);
      setCanvasSize();

      // Scroll Animation
      const scrollObj = { frame: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      tl.to(scrollObj, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => renderFrame(Math.round(scrollObj.frame)),
      });

      // Content Fades
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '15% top',
            scrub: true,
          }
        }
      );

      // Subtle buoyancy effect
      gsap.to(canvas, {
        y: '+=4px',
        rotation: 0.3,
        duration: 3.5,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to(canvas, {
        x: '+=2px',
        duration: 4.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      return () => {
        window.removeEventListener('resize', setCanvasSize);
      };
    }, containerRef);

    return () => ctx.revert();
  }, [isLoaded, images]);

  return (
    <div ref={containerRef} className="relative h-screen bg-forest-night overflow-hidden">
      {/* Animation Container */}
      <div className="relative h-full w-full">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover block"
        />

        {/* Overlay Content */}
        <div
          ref={textRef}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <div className="max-w-4xl space-y-6 pointer-events-auto">
            <div className="inline-block px-4 py-1.5 mb-2 bg-gold-primary/10 backdrop-blur-md rounded-full border border-gold-primary/20">
              <span className="text-gold-primary text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase">
                Conservation Initiative
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-display font-medium text-gold-header tracking-tight leading-none drop-shadow-2xl">
              Guardians of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-gold-header to-gold-soft/50">
                the Wilds
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-gold-soft/80 font-serif italic max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
              Protecting the Indian Star Tortoise Through <br className="hidden md:block" />
              Wilderness & Conservation Law
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
              <button
                onClick={onStart}
                className="group inline-flex items-center gap-3 bg-gold-primary text-forest-night font-sans font-medium tracking-[0.15em] uppercase text-[10px] md:text-xs px-12 py-5 rounded-full shadow-2xl hover:bg-gold-soft transition-all duration-300 active:scale-95"
              >
                Start Quiz
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Visual Theme Enhancements */}
        {/* Light Rays */}
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-header/10 via-transparent to-transparent z-10" />

        {/* Deep Forest Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-alt/20 via-transparent to-forest-night pointer-events-none z-10" />

        {/* Floating Particles (Simple CSS implementation) */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full blur-[1px]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
                animation: `float ${10 + Math.random() * 20}s linear infinite`,
                animationDelay: `${Math.random() * -20}s`
              }}
            />
          ))}
        </div>

        {/* Moving Ticker at the bottom of sticky container */}
        <div className="absolute bottom-0 left-0 w-full z-30">
          <MovingTicker />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-100px) translateX(20px); }
          100% { transform: translateY(-200px) translateX(0); }
        }
      `}</style>
    </div>
  );
};

