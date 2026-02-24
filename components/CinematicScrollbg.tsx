import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CinematicScrollbgProps {
    triggerElement: HTMLElement | null;
}

export const CinematicScrollbg: React.FC<CinematicScrollbgProps> = ({ triggerElement }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const startFrame = 20;
    const endFrame = 62;
    const frameCount = endFrame - startFrame + 1;

    const currentFrame = (index: number) =>
        `/cinematic-bg/ezgif-frame-${(startFrame + index).toString().padStart(3, '0')}.png`;

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) setIsLoaded(true);
            };
            img.onerror = () => loadedCount++;
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    useEffect(() => {
        if (!isLoaded || !canvasRef.current || !triggerElement) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(0);
        };

        const renderFrame = (index: number) => {
            if (images[index] && context) {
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

        const ctx = gsap.context(() => {
            window.addEventListener('resize', setCanvasSize);
            setCanvasSize();

            // Visibility Toggle - Trigger earlier at 80% from top
            ScrollTrigger.create({
                trigger: triggerElement,
                start: 'top 80%',
                end: 'bottom top',
                onToggle: (self) => setIsVisible(self.isActive),
                // Markers can be helpful for debugging but I won't add them.
            });

            // Scrub frames based on scroll within trigger range
            const scrollObj = { frame: 0 };
            gsap.to(scrollObj, {
                frame: frameCount - 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: triggerElement,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.2,
                    onUpdate: (self) => renderFrame(Math.round(scrollObj.frame)),
                }
            });

            return () => {
                window.removeEventListener('resize', setCanvasSize);
            };
        }, triggerElement);

        return () => ctx.revert();
    }, [isLoaded, images, triggerElement]);

    return (
        <div ref={containerRef} className={`fixed inset-0 w-full h-full pointer-events-none transition-opacity duration-500 z-0 bg-forest-night ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover block"
            />
            {/* Minimal atmospheric gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-forest-night/80 via-transparent to-forest-night/80" />

            {/* Global Frame Overlay */}
            <div className="absolute inset-4 md:inset-8 border border-white/5 pointer-events-none opacity-20" />
        </div>
    );
};
