import React from 'react';

const STATS = [
    { label: "Adult carapace length", value: "38", unit: "cm", color: "border-gold-primary" },
    { label: "Average adult weight", value: "7", unit: "kg", color: "border-gold-earth" },
    { label: "Average lifespan", value: "80", unit: "yrs", color: "border-gold-soft" },
    { label: "Eggs per clutch", value: "10", unit: "eggs", color: "border-earth-moss" },
];

export const SpeciesProfile: React.FC = () => {
    return (
        <section className="py-32 px-6 relative overflow-hidden border-t border-white/5">
            {/* Architectural Frame */}
            <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">

                {/* Text Content */}
                <div className="flex-1 space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-xs font-sans font-medium uppercase tracking-[0.3em] text-gold-primary flex items-center gap-2">
                            <span className="w-4 h-[2px] bg-gold-primary" /> THE SPECIES
                        </h2>
                        <h3 className="text-5xl md:text-7xl font-display font-medium text-gold-header leading-[1.1]">
                            Meet the Sacred<br />
                            <span className="text-gold-soft italic font-serif">Indian Star</span><br />
                            Tortoise
                        </h3>
                    </div>

                    <div className="space-y-6 max-w-xl">
                        <p className="text-earth-body font-sans text-lg leading-relaxed">
                            The Indian Star Tortoise, <span className="italic font-serif">Geochelone elegans</span>, is renowned for its strikingly patterned, star-like radiating lines on its high-domed carapace. Found in the dry scrub forests of South Asia, it is a living jewel of the terrestrial world, embodying resilience and natural elegance.
                        </p>
                        <p className="text-earth-body font-sans text-lg leading-relaxed">
                            Unlike their aquatic cousins, these master architects of the land are purely terrestrial. They play a critical role in their ecosystems as seed dispersers, slowly traversing the arid landscapes of India and Sri Lanka, surviving through remarkable physiological adaptations to heat and drought.
                        </p>
                    </div>

                    <div className="pt-4">
                        <button className="group flex items-center gap-3 text-gold-primary font-medium uppercase tracking-widest text-xs border-b border-gold-primary/20 pb-2 hover:border-gold-primary transition-all duration-300">
                            Explore the sacred species
                            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:max-w-xl">
                    {STATS.map((stat, index) => (
                        <div key={index} className={`bg-forest-card p-10 shadow-2xl border-l-4 ${stat.color} transition-transform duration-500 hover:-translate-y-2 group`}>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-6xl font-display font-medium text-gold-header tracking-tighter group-hover:text-gold-primary transition-colors">
                                    {stat.value}
                                </span>
                                <span className="text-sm font-medium text-gold-soft/40 uppercase tracking-widest">
                                    {stat.unit}
                                </span>
                            </div>
                            <p className="text-earth-body/60 font-sans text-[10px] uppercase tracking-widest leading-tight">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

            </div>

            {/* Background Text Overlay */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 pointer-events-none select-none opacity-[0.03]">
                <span className="text-[20vw] font-display font-medium text-gold-primary whitespace-nowrap leading-none">
                    GEOCHELONE
                </span>
            </div>
        </section>
    );
};
