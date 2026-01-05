import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Zap, Battery, ShieldCheck, TrendingUp, ChevronDown, Globe, Map, Target, Activity } from 'lucide-react';
import { useNavigation } from './NavigationContext';
import { Page } from '../types';

const Hero: React.FC = () => {
    return (
        <div className="relative min-h-screen w-full flex items-center overflow-hidden bg-black py-20">
            {/* Cinematic Background */}
            <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[30s] scale-125 hover:scale-100 opacity-40 will-change-transform"
                style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2025/10/08175718/Photo-2025-03-28-9-14-08-AM-scaled.jpg")' }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent"></div>
            </div>
            
            <div className="relative z-10 container mx-auto px-6 lg:px-16">
                <div className="max-w-6xl space-y-12">
                    <div className="inline-flex items-center space-x-4 bg-white/5 backdrop-blur-2xl px-6 py-3 border border-white/10 rounded-none transform -skew-x-12">
                        <Activity size={16} className="text-[#e56417] transform skew-x-12" />
                        <span className="text-white text-[10px] font-black uppercase tracking-[0.4em] transform skew-x-12">TSXV: PTX | DATA LIVE</span>
                    </div>
                    
                    <div className="space-y-4">
                        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black text-white leading-[0.85] tracking-tighter uppercase italic">
                            Unearth<br/>
                            <span className="text-[#e56417] not-italic">Wealth.</span>
                        </h1>
                        <div className="flex items-center space-x-6">
                            <div className="h-px flex-1 bg-white/10"></div>
                            <span className="text-white/30 font-black text-[10px] tracking-[0.5em] uppercase">Established 2005</span>
                        </div>
                    </div>
                    
                    <p className="text-lg md:text-2xl text-gray-400 max-w-2xl font-light leading-relaxed">
                        Precision exploration in Northern Ontario. We are the architects of the strategic metal supply chain for the 21st century.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6 pt-10">
                        <button className="group relative overflow-hidden bg-[#e56417] text-white px-14 py-8 text-[11px] font-black uppercase tracking-[0.3em] transition-all hover:bg-white hover:text-black">
                            <span className="relative z-10 flex items-center">
                                EXPLORE ASSETS <ArrowRight className="ml-6 group-hover:translate-x-2 transition-transform" size={20} />
                            </span>
                        </button>
                        <button className="glass text-white px-14 py-8 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all">
                            INVESTOR HUB
                        </button>
                    </div>
                </div>
            </div>

            {/* Industrial Decals */}
            <div className="absolute top-1/4 -right-20 opacity-10 pointer-events-none hidden lg:block">
                <span className="text-[15rem] font-black text-outline uppercase tracking-tighter">ONTARIO</span>
            </div>
            
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent"></div>
                <div className="mt-4 text-[10px] font-black text-white/30 uppercase tracking-[0.4em] animate-pulse">Scroll to Core</div>
            </div>
        </div>
    );
};

const GeologyExplainer: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const totalHeight = rect.height;
            const scrollStart = -rect.top;
            
            let p = scrollStart / (totalHeight - windowHeight);
            p = Math.max(0, Math.min(1, p));
            setProgress(p);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const steps = [
        {
            title: "SURFACE TERRAIN",
            tag: "GEOGRAPHY",
            desc: "The Canadian Shield. A rugged exterior protecting billions of dollars in dormant minerals.",
            icon: <Globe size={24} />,
            depth: "000M"
        },
        {
            title: "TILL LAYERS",
            tag: "OVERBURDEN",
            desc: "Sub-surface soil mapping. We eliminate the noise to find the signal in the bedrock.",
            icon: <ShieldCheck size={24} />,
            depth: "045M"
        },
        {
            title: "HOST FORMATION",
            tag: "BEDROCK",
            desc: "The Lansdowne House Igneous Complex. A massive volcanic engine of mineral deposition.",
            icon: <Target size={24} />,
            depth: "150M"
        },
        {
            title: "VEIN SYSTEMS",
            tag: "CU-NI ENRICHMENT",
            desc: "Concentrated Copper and Nickel. The fundamental building blocks of modern battery architecture.",
            icon: <Zap size={24} />,
            depth: "320M"
        },
        {
            title: "OROGENIC CORE",
            tag: "AU STRUCTURES",
            desc: "High-grade Gold veins forged in extreme pressure. Pure leverage for our shareholders.",
            icon: <Sparkles size={24} />,
            depth: "550M"
        }
    ];

    const currentStepIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));

    return (
        <div ref={containerRef} className="relative bg-black" style={{ height: '450vh' }}>
            <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row items-center overflow-hidden">
                
                {/* 3D Visual - Responsive Position */}
                <div className="absolute inset-0 lg:w-1/2 lg:left-1/2 flex items-center justify-center pointer-events-none perspective-[2500px]">
                    <div 
                        className="relative w-[280px] sm:w-[400px] lg:w-[500px] aspect-square transition-all duration-1000 ease-out will-change-transform"
                        style={{ 
                            transform: `translateY(${progress * -150}px) rotateX(55deg) rotateZ(-45deg)`,
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        {/* 3D Cube Construction */}
                        {/* Top Face */}
                        <div 
                            className="absolute inset-0 bg-[#1a2e1a] border-2 border-white/20 scanline transition-all duration-700"
                            style={{ 
                                transform: `translateZ(${progress > 0.1 ? '120px' : '0px'})`, 
                                opacity: progress > 0.2 ? 0.05 : 1 
                            }}
                        >
                            <div className="p-6 mono text-[9px] text-white font-bold opacity-30">SECTOR_ST_01 // NORTHERN_GRID</div>
                        </div>

                        {/* Body - Host Rock */}
                        <div className="absolute inset-0 bg-neutral-900 border border-white/5" style={{ transform: 'translateZ(-100px)', height: '100%' }}></div>
                        
                        {/* Mineral Deposits (Glowing) */}
                        <div 
                            className="absolute inset-0 bg-gradient-to-br from-[#e56417] to-transparent blur-3xl transition-all duration-700"
                            style={{ 
                                transform: `translateZ(-280px) scale(${progress > 0.6 ? 1.2 : 0.4})`, 
                                opacity: progress > 0.6 ? 0.7 : 0 
                            }}
                        ></div>

                        <div 
                            className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-transparent blur-[60px] transition-all duration-1000"
                            style={{ 
                                transform: `translateZ(-450px) scale(${progress > 0.85 ? 1.5 : 0.2})`, 
                                opacity: progress > 0.85 ? 0.8 : 0 
                            }}
                        ></div>

                        {/* Coordinate Data Labels */}
                        <div className="absolute -left-20 top-0 mono text-[8px] text-white/20 space-y-2">
                            <div>LONG: 87.12.44</div>
                            <div>LAT: 52.09.11</div>
                            <div className="text-[#e56417]">STATUS: DRILLING_ACTIVE</div>
                        </div>
                    </div>

                    {/* Ambient Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(229,100,23,0.08),transparent)] pointer-events-none"></div>
                </div>

                {/* Content Side */}
                <div className="relative z-20 w-full lg:w-1/2 h-full flex flex-col justify-center px-6 lg:px-24">
                    <div className="max-w-xl space-y-12 lg:space-y-20">
                        <div className="space-y-4">
                            <h2 className="text-[#e56417] text-[10px] font-black uppercase tracking-[0.6em] flex items-center mono">
                                <div className="h-px w-10 bg-[#e56417] mr-6"></div>
                                TECHNICAL_DEEP_SAMPLE
                            </h2>
                            <h3 className="text-4xl sm:text-6xl lg:text-8xl font-black text-white leading-tight tracking-tighter uppercase italic">
                                Below the<br/>
                                <span className="not-italic text-outline">Surface.</span>
                            </h3>
                        </div>

                        <div className="relative h-48 sm:h-64">
                            {steps.map((step, idx) => (
                                <div 
                                    key={idx}
                                    className={`absolute inset-0 transition-all duration-1000 flex flex-col justify-center ${
                                        idx === currentStepIndex ? 'opacity-100 translate-y-0 scale-100 visible' : 'opacity-0 translate-y-10 scale-90 invisible'
                                    }`}
                                >
                                    <div className="flex items-center space-x-6 mb-8">
                                        <div className="p-5 glass rounded-none text-[#e56417]">{step.icon}</div>
                                        <div>
                                            <div className="text-[#e56417] font-black text-[10px] tracking-[0.3em] uppercase">{step.tag}</div>
                                            <div className="text-white/40 mono text-xs mt-1">EST_DEPTH: {step.depth}</div>
                                        </div>
                                    </div>
                                    <h4 className="text-2xl sm:text-4xl font-black text-white mb-6 uppercase tracking-tighter">{step.title}</h4>
                                    <p className="text-gray-400 text-sm sm:text-lg font-light leading-relaxed max-w-md">{step.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Progress Stepper */}
                        <div className="flex items-center space-x-3 pt-12">
                            {steps.map((_, idx) => (
                                <div 
                                    key={idx} 
                                    className={`h-[1px] transition-all duration-500 ${
                                        idx === currentStepIndex ? 'w-20 bg-[#e56417]' : 'w-4 bg-white/20'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Depth Indicator Bar */}
                <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 flex flex-col items-center space-y-12">
                     <div className="mono text-[8px] text-white/30 uppercase tracking-[0.5em] rotate-90 translate-y-8">DEPTH_METRIC</div>
                     <div className="relative w-[1px] h-48 bg-white/10">
                        <div 
                            className="absolute top-0 w-full bg-[#e56417] shadow-[0_0_15px_#e56417] transition-all duration-300"
                            style={{ height: `${progress * 100}%` }}
                        ></div>
                     </div>
                     <div className="mono text-[#e56417] text-xs font-bold">{Math.round(progress * 600)}M</div>
                </div>
            </div>
        </div>
    );
};

const ProjectDashboard: React.FC = () => {
    return (
        <div className="bg-[#0a0a0a] py-32 border-t border-white/5">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row gap-12 h-auto lg:h-[800px]">
                    
                    {/* W2 Featured */}
                    <div className="relative flex-[1.5] group overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer min-h-[500px]">
                        <div 
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-[5s] group-hover:scale-110 opacity-60"
                            style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/project1-bg.jpg")' }}
                        ></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                        
                        <div className="absolute inset-0 p-10 lg:p-20 flex flex-col justify-end space-y-8">
                            <span className="mono text-[#e56417] text-[10px] font-black tracking-[0.5em] uppercase">FEATURED_ASSET</span>
                            <h3 className="text-5xl lg:text-8xl font-black text-white tracking-tighter uppercase italic leading-[0.85]">W2<br/><span className="not-italic text-outline">CU-NI-PGE</span></h3>
                            <p className="text-gray-400 max-w-sm text-sm lg:text-lg font-light leading-relaxed"> Strategic positioning in the Ring of Fire. A multi-commodity powerhouse.</p>
                            <button className="flex items-center text-[10px] font-black uppercase tracking-[0.4em] text-white group-hover:text-[#e56417] transition-all">
                                VIEW TECHNICAL DATA <ArrowRight className="ml-6 group-hover:translate-x-3 transition-transform" size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Secondary Stack */}
                    <div className="flex-1 flex flex-col gap-12">
                        {/* Gold JV */}
                        <div className="relative flex-1 group overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer min-h-[300px]">
                            <div 
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-[5s] group-hover:scale-110 opacity-40"
                                style={{ backgroundImage: 'url("https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/05/07152333/project2-bg.jpg")' }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 p-10 space-y-4">
                                <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">SOUTH TIMMINS <span className="not-italic text-gray-500">GOLD</span></h3>
                                <div className="h-px w-0 bg-[#e56417] group-hover:w-16 transition-all duration-700"></div>
                            </div>
                        </div>

                        {/* Royatly Engine */}
                        <div className="relative flex-1 group bg-[#111] border border-white/5 p-12 flex flex-col justify-center items-center text-center cursor-pointer min-h-[300px]">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(229,100,23,0.05),transparent)]"></div>
                            <Activity className="text-[#e56417] mb-8" size={48} />
                            <h3 className="text-2xl font-black text-white tracking-[0.2em] uppercase mb-4">ROYALTY PORTFOLIO</h3>
                            <p className="text-[10px] text-gray-500 font-bold tracking-[0.3em] uppercase">Diversified Cash Flow Engine</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NewsFeed: React.FC = () => {
    return (
        <div className="bg-white py-32 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-8">
                    <div className="space-y-4">
                        <span className="text-[#e56417] font-black text-[10px] tracking-[0.6em] uppercase mono">INTEL_STREAM.V_01</span>
                        <h2 className="text-5xl sm:text-7xl lg:text-9xl font-black text-black tracking-tighter italic uppercase leading-none">LATEST <span className="not-italic text-gray-200">INTEL.</span></h2>
                    </div>
                    <button className="text-[10px] font-black uppercase tracking-[0.3em] border-b-2 border-black pb-3 hover:text-[#e56417] hover:border-[#e56417] transition-all">
                        HUB ACCESS
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {[
                        { date: 'DEC 01, 2025', title: 'PTX METALS LAUNCHES 5,000M DRILL PROGRAM AT W2 CU-NI-PGE-AU PROJECT' },
                        { date: 'NOV 24, 2025', title: 'GREEN CANADA CORPORATION ANNOUNCES PROPOSED GOING PUBLIC TRANSACTION' },
                        { date: 'NOV 07, 2025', title: 'PTX METALS INC. REPORTS COMPILATION OF GEOPHYSICAL DATA AT W2 PROJECT' }
                    ].map((item, idx) => (
                        <div key={idx} className="group cursor-pointer border-l border-gray-100 pl-10 py-4 hover:border-[#e56417] transition-all duration-500">
                            <div className="mono text-[10px] font-black text-gray-400 tracking-[0.2em] mb-6">{item.date}</div>
                            <h3 className="text-xl sm:text-2xl font-black text-black leading-tight mb-10 group-hover:text-[#e56417] transition-colors">{item.title}</h3>
                            <div className="flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 group-hover:text-black group-hover:translate-x-2 transition-all">
                                READ BRIEF <ArrowRight className="ml-4 text-[#e56417]" size={16} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const MetricsGrid: React.FC = () => {
    return (
        <div className="bg-[#050505] py-20 border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
                    {[
                        { label: 'HECTARES_SECURED', val: '220K+' },
                        { label: 'DRILL_SAMPLES', val: '120+' },
                        { label: 'CORE_ASSETS', val: '03' },
                        { label: 'TIER_ONE_FOCUS', val: 'TRUE' }
                    ].map((stat, idx) => (
                        <div key={idx} className="space-y-4">
                            <div className="mono text-[8px] font-black text-[#e56417] tracking-[0.4em] uppercase">{stat.label}</div>
                            <div className="text-4xl sm:text-6xl lg:text-7xl font-black text-white italic tracking-tighter uppercase">{stat.val}</div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Ambient Technical Map Overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none grid-bg"></div>
        </div>
    );
};

const HighValueCTA: React.FC = () => {
    return (
        <div className="bg-[#e56417] py-32 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>
            
            <div className="container mx-auto px-6 text-center relative z-10">
                <div className="max-w-4xl mx-auto space-y-12">
                    <h2 className="text-5xl sm:text-7xl md:text-[10rem] font-black text-white leading-none tracking-tighter italic uppercase">
                        FUEL THE<br/>
                        <span className="not-italic opacity-30 text-outline">FUTURE.</span>
                    </h2>
                    <p className="text-lg sm:text-2xl text-white/90 font-light max-w-xl mx-auto leading-relaxed">
                        Secure early access to drill results and strategic technical updates. Join the PTX list.
                    </p>
                    <form className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto pt-6">
                        <input 
                            type="email" 
                            placeholder="EMAIL_ADDRESS_ENTRY" 
                            className="flex-1 bg-white text-black px-10 py-8 text-xs font-black focus:outline-none focus:ring-4 focus:ring-white/20 transition-all uppercase tracking-[0.3em] rounded-none" 
                        />
                        <button className="bg-black text-white px-16 py-8 text-xs font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all rounded-none">
                            SUBSCRIBE
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const Home: React.FC = () => {
  return (
    <div className="bg-black scroll-smooth">
      <Hero />
      <MetricsGrid />
      <GeologyExplainer />
      <ProjectDashboard />
      <NewsFeed />
      <HighValueCTA />
    </div>
  );
};
