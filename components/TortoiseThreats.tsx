import React from 'react';
import { FlipCard } from './FlipCard';
import { Anchor, Home, Thermometer, Box, ShieldAlert, Ship } from 'lucide-react';

// Custom SVG Illustration Components
const PetTradeIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-gold-primary/40 group-hover:text-gold-primary transition-colors duration-500" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M25 45 C25 20 75 20 75 45 V80 H25 V45 Z" />
        <path d="M35 28 V80 M45 24 V80 M55 24 V80 M65 28 V80" />
        <path d="M25 55 H75 M25 70 H75" />
        <circle cx="50" cy="24" r="3" />
        <path d="M40 75 Q40 60 55 60 Q65 60 68 70 L72 72 Q75 75 72 78 L68 76 Q65 80 50 80 Z" className="opacity-80" />
        <rect x="70" y="65" width="12" height="10" rx="1" className="fill-gold-primary/20" />
        <path d="M73 65 V61 Q73 57 76 57 Q79 57 79 61 V65" />
    </svg>
);

const AgricultureIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-gold-primary/40 group-hover:text-gold-primary transition-colors duration-500" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M42 55 H65 V75 H42 V55 Z" />
        <path d="M42 65 H35 V75 H42" />
        <path d="M65 60 H72 V75 H65" />
        <rect x="48" y="45" width="12" height="10" />
        <circle cx="42" cy="75" r="10" />
        <circle cx="68" cy="78" r="7" />
        <path d="M62 55 V45" />
        <path d="M85 75 V65" strokeWidth="2" />
        <path d="M85 65 C95 65 95 50 85 50 C75 50 75 65 85 65 Z" />
        <path d="M10 85 Q30 78 50 85 T90 85" />
        <path d="M15 85 L10 95 M35 85 L30 95 M55 85 L50 95 M75 85 L70 95" />
    </svg>
);

const DroughtIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-gold-primary/40 group-hover:text-gold-primary transition-colors duration-500" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M15 80 L30 75 L45 82 L65 78 L85 85" />
        <path d="M30 75 L28 65 M45 82 L48 92 M65 78 L68 85" />
        <circle cx="50" cy="30" r="12" strokeDasharray="4 4" />
        <path d="M50 10 V15 M70 30 H75 M50 50 V55 M30 30 H25" />
        <path d="M65 15 L68 18 M65 45 L68 42 M35 45 L32 42 M35 15 L32 18" />
        <rect x="75" y="25" width="6" height="35" rx="3" />
        <circle cx="78" cy="65" r="5" />
        <path d="M78 55 V35" strokeWidth="2" />
    </svg>
);

const PredatorIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-gold-primary/40 group-hover:text-gold-primary transition-colors duration-500" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M20 75 L25 55 L35 50 L50 45 L65 45 L75 55 L85 58 L82 65 L70 62 L65 75 M35 50 L30 75" />
        <path d="M75 55 L80 45 L85 45 L82 58" />
        <path d="M82 50 L83 50" strokeWidth="2" />
        <path d="M85 55 L90 58 L88 60" />
        <path d="M20 75 Q15 65 10 70" />
    </svg>
);

const TraffickingIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-gold-primary/40 group-hover:text-gold-primary transition-colors duration-500" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M20 70 Q20 45 45 45 Q65 45 70 60" />
        <path d="M20 70 H70" />
        <path d="M25 70 L22 75 M35 70 L35 78 M55 70 L55 78 M65 70 L68 75" />
        <path d="M35 48 L45 55 L55 48 M45 55 V70" className="opacity-40" />
        <rect x="55" y="55" width="30" height="20" rx="2" className="fill-gold-primary/10" />
        <path d="M65 55 V50 H75 V55" />
        <rect x="68" y="65" width="4" height="4" rx="1" fill="currentColor" />
    </svg>
);

const RoadIllustration = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-gold-primary/40 group-hover:text-gold-primary transition-colors duration-500" stroke="currentColor" fill="none" strokeWidth="1.5">
        <path d="M40 20 L15 95 M60 20 L85 95" />
        <path d="M50 30 V40 M50 55 V65 M50 80 V90" strokeDasharray="4 4" />
        <path d="M42 55 Q50 40 58 55 L62 58 Q65 60 62 62 L58 60 Q50 65 42 60 Z" />
        <path d="M42 55 L38 52 M42 60 L38 63 M58 55 L62 52 M58 60 L62 63" />
    </svg>
);

const THREATS = [
    {
        number: "01",
        title: "Illegal Pet Trade",
        description: "Thousands of Indian Star Tortoises are poached each year for the international exotic pet market. Despite legal protections, high demand drives a destructive black market trade.",
        icon: <Anchor size={20} />,
        illustration: <PetTradeIllustration />,
    },
    {
        number: "02",
        title: "Agricultural Expansion",
        description: "As forests are cleared for monoculture farming, tortoises lose the dry scrub habitats and specific forage plants they've relied on for millions of years.",
        icon: <Home size={20} />,
        illustration: <AgricultureIllustration />,
    },
    {
        number: "03",
        title: "Drought & Heatwaves",
        description: "Climate change is intensifying drought cycles in arid regions, drying up seasonal water sources and making it harder for tortoises to thermo-regulate in open scrubland.",
        icon: <Thermometer size={20} />,
        illustration: <DroughtIllustration />,
    },
    {
        number: "04",
        title: "Invasive Predators",
        description: "Feral cats, dogs, and invasive rats prey on vulnerable hatchlings. Without natural defenses against these introduced species, entire populations face collapse.",
        icon: <Box size={20} />,
        illustration: <PredatorIllustration />,
    },
    {
        number: "05",
        title: "Shell Trafficking",
        description: "Beyond the pet trade, tortoise shells are illegally harvested for traditional medicines and decorative ornaments, leading to a silent decline in protected reserves.",
        icon: <ShieldAlert size={20} />,
        illustration: <TraffickingIllustration />,
    },
    {
        number: "06",
        title: "Road Mortality",
        description: "Increasing infrastructure through wilderness areas forces tortoises to cross busy roads. Their slow movement makes them extremely vulnerable to vehicle collisions.",
        icon: <Ship size={20} />,
        illustration: <RoadIllustration />,
    },
];

export const TortoiseThreats: React.FC = () => {
    return (
        <section className="py-32 px-6 relative overflow-hidden border-t border-gold-primary/10">
            {/* Architectural Frame */}
            <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

            {/* Background decoration */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #C2A14A 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-primary/20 to-transparent" />

            <div className="max-w-7xl mx-auto">
                <div className="mb-20 space-y-4">
                    <h2 className="text-xs font-sans font-medium uppercase tracking-[0.3em] text-gold-primary">
                        Current Threats
                    </h2>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <h3 className="text-4xl md:text-6xl font-display font-medium text-gold-header leading-tight max-w-2xl">
                            The struggle for space <br />
                            <span className="text-gold-soft/40 italic font-serif">in a fragmenting world.</span>
                        </h3>
                        <p className="text-earth-body font-sans max-w-sm text-sm leading-relaxed">
                            Habitat loss and illegal trafficking are the primary drivers of tortoise population decline. Protecting their home range is essential for survival.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {THREATS.map((threat, index) => (
                        <FlipCard
                            key={index}
                            number={threat.number}
                            title={threat.title}
                            description={threat.description}
                            icon={threat.icon}
                            illustration={threat.illustration}
                        />
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-primary/10 to-transparent" />
        </section>
    );
};
