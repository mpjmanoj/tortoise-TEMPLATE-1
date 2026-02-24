import React from 'react';
import { Shield, Globe, Award, Heart, Leaf, Users } from 'lucide-react';

const NGO_PARTNERS = [
    {
        name: "SSTCN",
        fullName: "Students’ Sea Turtle Conservation Network",
        icon: <Shield className="w-5 h-5" />,
        description: "Pioneering youth-led conservation since 1988."
    },
    {
        name: "RSTPC",
        fullName: "Rushikulya Sea Turtle Protection Committee",
        icon: <Globe className="w-5 h-5" />,
        description: "Protecting mass nesting sites in Odisha."
    },
    {
        name: "TREE Foundation",
        fullName: "Tactical Research and Environmental Education",
        icon: <Leaf className="w-5 h-5" />,
        description: "Advancing marine and terrestrial biodiversity."
    },
    {
        name: "Dakshin Foundation",
        fullName: "Dakshin Foundation",
        icon: <Shield className="w-5 h-5" />,
        description: "Promoting conservation and natural resource management."
    },
    {
        name: "SNM",
        fullName: "Sahyadri Nisarga Mitra",
        icon: <Award className="w-5 h-5" />,
        description: "Dedicated to the protection of Indian biodiversity."
    },
    {
        name: "WTI",
        fullName: "Wildlife Trust of India",
        icon: <Users className="w-5 h-5" />,
        description: "Protecting wildlife and its habitat across India."
    }
];

export const NGOSection: React.FC = () => {
    return (
        <section className="pb-32 pt-0 px-6 relative overflow-hidden flex flex-col items-center border-t border-white/5">
            {/* Architectural Frame */}
            <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

            {/* Background Decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-xs font-sans font-medium uppercase tracking-[0.3em] text-gold-primary">
                        Our Conservation Network
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-display font-medium text-gold-header">
                        Guardians of the Biodiversity
                    </h3>
                    <p className="text-gold-soft/40 font-serif italic max-w-2xl mx-auto">
                        Working alongside India's most dedicated conservation organizations to protect our natural heritage.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {NGO_PARTNERS.map((ngo, index) => (
                        <div
                            key={index}
                            className="group p-8 bg-forest-alt/30 border border-white/5 rounded-sm hover:border-gold-primary/30 transition-all duration-500 hover:-translate-y-1"
                        >
                            <div className="flex items-start gap-4 mb-6">
                                <div className="p-3 bg-gold-primary/10 rounded-sm text-gold-primary group-hover:bg-gold-primary group-hover:text-forest-night transition-all duration-500">
                                    {ngo.icon}
                                </div>
                                <div>
                                    <h4 className="text-xl font-display font-medium text-gold-header group-hover:text-gold-primary transition-colors">
                                        {ngo.name}
                                    </h4>
                                    <p className="text-[10px] font-sans uppercase tracking-widest text-gold-soft/30">
                                        {ngo.fullName}
                                    </p>
                                </div>
                            </div>
                            <p className="text-gold-soft/60 font-sans text-sm leading-relaxed">
                                {ngo.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
