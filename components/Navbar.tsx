import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';

interface NavbarProps {
    onLogoClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogoClick }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isOverDarkHero = !scrolled;

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out flex justify-center py-6 md:py-8 pointer-events-none`}
            >
                <div
                    className={`
                        w-[92%] max-w-6xl px-8 h-12 md:h-16 flex items-center justify-between rounded-full
                        transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1) pointer-events-auto
                        ${scrolled
                            ? 'bg-forest-night/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/10 scale-[0.96] translate-y-1'
                            : 'bg-transparent border border-transparent'
                        }
                    `}
                >
                    {/* Logo Section */}
                    <button
                        onClick={onLogoClick}
                        className="flex items-center gap-4 group"
                    >
                        <div
                            className={`
                                relative w-6 h-6 md:w-8 md:h-8 flex items-center justify-center
                                transition-all duration-500
                                ${isOverDarkHero ? 'text-gold-primary' : 'text-gold-earth'}
                            `}
                        >
                            <div className={`absolute inset-0 border-2 rounded-lg rotate-45 transition-transform duration-700 group-hover:rotate-[135deg] ${isOverDarkHero ? 'border-gold-primary/50' : 'border-gold-earth/50'}`} />
                            <div className={`w-1.5 h-1.5 rounded-full ${isOverDarkHero ? 'bg-gold-header shadow-[0_0_10px_rgba(194,161,74,0.8)]' : 'bg-gold-earth'}`} />
                        </div>
                        <span
                            className={`
                                font-sans font-medium text-xs md:text-sm tracking-[0.2em] uppercase transition-colors duration-500
                                ${isOverDarkHero ? 'text-gold-header' : 'text-forest-night'}
                            `}
                        >
                            STAR TORTOISE<span className={isOverDarkHero ? 'text-gold-primary opacity-80' : 'text-gold-earth'}>INITIATIVE</span>
                        </span>
                    </button>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-10 lg:gap-14">
                        {['Home', 'Our Story', 'Join Us'].map(link => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase().replace(' ', '-')}`}
                                className={`
                                    font-sans font-medium text-[10px] tracking-[1px] uppercase transition-all duration-500 relative group
                                    ${isOverDarkHero ? 'text-gold-header/60 hover:text-gold-header' : 'text-forest-night/60 hover:text-forest-night'}
                                `}
                            >
                                {link}
                                <span
                                    className={`
                                        absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-500 group-hover:w-full
                                        ${isOverDarkHero ? 'bg-gold-primary' : 'bg-forest-night'}
                                    `}
                                />
                            </a>
                        ))}
                        <button
                            className={`
                                group flex items-center gap-3 font-sans font-medium text-[10px] tracking-[1px] uppercase px-8 py-2.5 rounded-full transition-all duration-500 active:scale-95
                                ${isOverDarkHero
                                    ? 'bg-transparent text-gold-header border border-gold-primary/20 hover:bg-gold-primary hover:text-forest-night'
                                    : 'bg-forest-night text-gold-header hover:bg-gold-primary border border-forest-night'
                                }
                            `}
                        >
                            Donate
                            <Heart size={12} className={`transition-transform duration-300 group-hover:scale-125 ${isOverDarkHero ? 'text-gold-primary' : 'text-gold-header'}`} />
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`md:hidden p-2 transition-colors duration-500 ${isOverDarkHero ? 'text-gold-header' : 'text-forest-night'}`}
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation Overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[60] bg-forest-night flex flex-col items-center justify-center p-12">
                    <button
                        className="absolute top-10 right-10 text-gold-header/30 hover:text-gold-header transition-colors"
                        onClick={() => setMobileOpen(false)}
                    >
                        <X size={32} />
                    </button>

                    <div className="flex flex-col items-center gap-10">
                        {['Home', 'Our Story', 'Join Us'].map((link) => (
                            <a
                                key={link}
                                href="#"
                                onClick={() => setMobileOpen(false)}
                                className="font-display text-4xl text-gold-header/80 hover:text-gold-primary transition-all duration-300 tracking-tight"
                            >
                                {link}
                            </a>
                        ))}

                        <div className="h-px w-20 bg-gold-primary/10 my-6" />

                        <button className="bg-gold-primary text-forest-night font-sans font-medium tracking-[0.2em] uppercase px-12 py-5 rounded-full text-base shadow-[0_0_50px_rgba(194,161,74,0.1)] active:scale-95 transition-all">
                            Donate
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

