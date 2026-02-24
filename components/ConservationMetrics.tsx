import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const REGIONAL_DATA = [
    { label: "South Asia", value: 68, color: "#C2A14A" },
    { label: "Dry Scrublands", value: 14, color: "#8A6E2F" },
    { label: "Coastal Arid", value: 9, color: "#E5C97A" },
    { label: "Protected Parks", value: 7, color: "#2F3E2C" },
    { label: "Other", value: 2, color: "#6E7F63" },
];

const MORTALITY_DATA = [
    { label: "Trafficking", value: 42, color: "#C2A14A" },
    { label: "Poaching", value: 28, color: "#8A6E2F" },
    { label: "Habitat Loss", value: 18, color: "#2F3E2C" },
    { label: "Infrastructure", value: 8, color: "#3E5A3C" },
    { label: "Other", value: 4, color: "#6E7F63" },
];

const PROGRAM_METRICS = [
    { label: "Egg Survival Rate", value: 78, color: "#C2A14A" },
    { label: "Hatchling Success", value: 63, color: "#E5C97A" },
    { label: "Reserve Coverage", value: 91, color: "#2F3E2C" },
    { label: "Poaching Reduction", value: 54, color: "#8A6E2F" },
    { label: "Community Engagement", value: 85, color: "#6E7F63" },
];

export const ConservationMetrics: React.FC = () => {
    // ... (rest of useEffect logic preserved)
    const sectionRef = useRef<HTMLElement>(null);
    const barsRef = useRef<SVGGElement>(null);
    const circlesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        // Animate Bars
        if (barsRef.current) {
            const bars = barsRef.current.querySelectorAll('.chart-bar');
            gsap.fromTo(bars,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    duration: 1.5,
                    stagger: 0.1,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: barsRef.current,
                        start: "top 80%",
                    }
                }
            );
        }

        // Animate Circular Progress
        if (circlesRef.current) {
            const progressCircles = circlesRef.current.querySelectorAll('.progress-circle');
            progressCircles.forEach((circle: any) => {
                const value = circle.getAttribute('data-value');
                const path = circle.querySelector('.progress-path');
                const length = path.getTotalLength();

                gsap.fromTo(path,
                    { strokeDasharray: length, strokeDashoffset: length },
                    {
                        strokeDashoffset: length - (length * value / 100),
                        duration: 2,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: circle,
                            start: "top 85%",
                        }
                    }
                );
            });
        }

        // Animate Trend Line
        const trendLine = sectionRef.current.querySelector('.trend-line');
        if (trendLine) {
            const length = (trendLine as SVGPathElement).getTotalLength();
            gsap.fromTo(trendLine,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                    strokeDashoffset: 0,
                    duration: 2.5,
                    ease: "sine.inOut",
                    scrollTrigger: {
                        trigger: trendLine,
                        start: "top 80%",
                    }
                }
            );
        }

        // Animate Donut Segments
        const donutSegments = sectionRef.current.querySelectorAll('.donut-segment');
        donutSegments.forEach((segment: any) => {
            const length = segment.getTotalLength();
            gsap.fromTo(segment,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                    strokeDashoffset: 0,
                    duration: 2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: segment,
                        start: "top 85%",
                    }
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section ref={sectionRef} className="py-32 px-6 text-gold-header relative overflow-hidden border-t border-white/5">
            {/* Architectural Frame */}
            <div className="absolute inset-6 md:inset-8 border border-white/5 pointer-events-none z-20" />

            <div className="max-w-7xl mx-auto space-y-32 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-white/5 pb-16">
                    <div className="space-y-4">
                        <h2 className="text-xs font-sans font-medium uppercase tracking-[0.4em] text-gold-primary">
                            Conservation Metrics
                        </h2>
                        <h3 className="text-4xl md:text-6xl font-display font-medium leading-tight">
                            Program Progress — <br />
                            <span className="text-gold-soft/40 italic font-serif">2024 Season</span>
                        </h3>
                    </div>
                    <div ref={circlesRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 w-full md:w-auto">
                        {PROGRAM_METRICS.map((metric, i) => (
                            <div key={i} className="flex flex-col items-center gap-4 progress-circle" data-value={metric.value}>
                                <div className="relative w-24 h-24">
                                    <svg className="w-full h-full -rotate-90">
                                        <circle cx="48" cy="48" r="40" className="fill-none stroke-white/5 stroke-[4]" />
                                        <circle cx="48" cy="48" r="40"
                                            className="fill-none stroke-[6] progress-path"
                                            style={{ stroke: metric.color, strokeLinecap: 'round' }}
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-xl font-display font-medium">{metric.value}%</span>
                                    </div>
                                </div>
                                <span className="text-[10px] font-medium uppercase tracking-widest text-center text-gold-soft/40 max-w-[100px]">
                                    {metric.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Population Trend - Line Chart */}
                    <div className="col-span-1 lg:col-span-2 space-y-8 bg-forest-alt/30 p-10 border border-white/5 rounded-sm">
                        <div className="space-y-2">
                            <h4 className="text-[10px] font-medium uppercase tracking-widest text-gold-primary">Population Trend</h4>
                            <h5 className="text-2xl font-display font-medium">Estimated Breeding Adults (1975 – 2024)</h5>
                        </div>

                        <div className="h-64 relative">
                            <svg className="w-full h-full" viewBox="0 0 1000 200" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="line-grad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#C2A14A" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#C2A14A" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path d="M0,80 L125,120 L250,150 L375,170 L500,165 L625,130 L750,110 L875,90 L1000,70 L1000,200 L0,200 Z" fill="url(#line-grad)" />
                                {/* Main Line */}
                                <path
                                    d="M0,80 L125,120 L250,150 L375,170 L500,165 L625,130 L750,110 L875,90 L1000,70"
                                    className="fill-none stroke-gold-primary stroke-[3] trend-line"
                                    style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
                                />
                                <path d="M0,200 L250,195 L500,180 L750,150 L1000,120" className="fill-none stroke-white/10 stroke-[1]" strokeDasharray="5,5" />
                                {[80, 120, 150, 170, 165, 130, 110, 90, 70].map((y, i) => (
                                    <circle key={i} cx={i * 125} cy={y} r="5" className="fill-forest-night stroke-gold-primary stroke-[2]" />
                                ))}
                            </svg>
                            <div className="flex justify-between mt-4 text-[10px] font-medium uppercase tracking-widest text-gold-soft/20">
                                <span>1975</span><span>1985</span><span>1995</span><span>2005</span><span>2015</span><span>2024</span>
                            </div>
                        </div>
                    </div>

                    {/* Regional Breakdown - Bar Chart */}
                    <div className="space-y-8 bg-forest-alt/30 p-10 border border-white/5 rounded-sm">
                        <div className="space-y-2">
                            <h4 className="text-[10px] font-medium uppercase tracking-widest text-gold-primary">Regional Breakdown</h4>
                            <h5 className="text-2xl font-display font-medium">Major Populations by Region (2024)</h5>
                        </div>

                        <div className="h-64 flex items-end justify-between gap-4">
                            <svg className="w-full h-full overflow-visible">
                                <g ref={barsRef} transform="translate(0, 240)">
                                    {REGIONAL_DATA.map((d, i) => {
                                        const width = 60;
                                        const gap = 20;
                                        const x = i * (width + gap);
                                        const height = (d.value / 100) * 200;
                                        return (
                                            <g key={i}>
                                                <rect
                                                    x={x} y={-height} width={width} height={height}
                                                    fill={d.color} className="chart-bar origin-bottom"
                                                    style={{ transform: `scaleY(0)` }}
                                                />
                                                <text x={x + width / 2} y={20} textAnchor="middle" className="text-[10px] fill-gold-header/40 uppercase font-medium tracking-tighter">
                                                    {d.label}
                                                </text>
                                                <text x={x + width / 2} y={-height - 10} textAnchor="middle" className="text-sm font-display font-medium fill-gold-header">
                                                    {d.value}%
                                                </text>
                                            </g>
                                        );
                                    })}
                                </g>
                                {/* Grid lines */}
                                <line x1="0" y1="240" x2="100%" y2="240" className="stroke-white/10" />
                                {[0, 25, 50, 75, 100].map(v => (
                                    <text key={v} x="-30" y={240 - (v / 100) * 200} className="text-[10px] fill-gold-soft/20">{v}%</text>
                                ))}
                            </svg>
                        </div>
                    </div>

                    {/* Threat Analysis - Donut Chart */}
                    <div className="space-y-8 bg-forest-alt/30 p-10 border border-white/5 rounded-sm flex flex-col items-center">
                        <div className="w-full space-y-2">
                            <h4 className="text-[10px] font-medium uppercase tracking-widest text-gold-primary">Threat Analysis</h4>
                            <h5 className="text-2xl font-display font-medium">Primary Mortality Causes</h5>
                        </div>

                        <div className="relative flex-1 flex items-center justify-center w-full">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
                                <div className="relative w-64 h-64 mx-auto">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="35"
                                            className="fill-none stroke-gold-primary stroke-[12] donut-segment"
                                            style={{ strokeDasharray: '220', strokeDashoffset: '220' }}
                                        />
                                        <circle cx="50" cy="50" r="35"
                                            className="fill-none stroke-gold-earth stroke-[12] donut-segment"
                                            style={{ strokeDasharray: '220', strokeDashoffset: '220', transform: 'rotate(150deg)', transformOrigin: 'center' }}
                                        />
                                        <circle cx="50" cy="50" r="35"
                                            className="fill-none stroke-gold-header stroke-[12]"
                                            style={{ opacity: 0.05 }}
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <div className="w-6 h-6 bg-gold-primary/20 rounded-full flex items-center justify-center mb-1">
                                            <div className="w-2 h-2 bg-gold-primary rounded-full" />
                                        </div>
                                        <span className="text-[10px] font-medium uppercase tracking-[.2em] text-gold-header/40">Threats</span>
                                    </div>
                                </div>
                                <ul className="space-y-4">
                                    {MORTALITY_DATA.map((d, i) => (
                                        <li key={i} className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                                                <span className="text-[11px] font-medium uppercase tracking-widest text-gold-header/60">{d.label}</span>
                                            </div>
                                            <span className="font-display font-medium text-lg text-gold-header">{d.value}%</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-primary/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            </div>
        </section>
    );
};
