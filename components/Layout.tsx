import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Twitter, Linkedin, TrendingUp, Download, Globe, ChevronRight } from 'lucide-react';
import { useNavigation } from './NavigationContext';
import { Page } from '../types';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const { navigateTo } = useNavigation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: Page) => {
    navigateTo(page);
    setIsMobileMenuOpen(false);
    setOpenSubmenu(null);
  };

  const navItems = [
    {
      name: 'CORPORATE',
      submenu: [
        { name: 'ABOUT US', page: 'about-us' as Page },
        { name: 'MANAGEMENT', page: 'management' as Page },
        { name: 'BOARD OF DIRECTORS', page: 'board' as Page },
        { name: 'TECHNICAL ADVISORS', page: 'advisors' as Page },
      ],
    },
    {
      name: 'PROJECTS',
      submenu: [
        { name: 'W2 CU-NI-PGE', page: 'projects-w2' as Page },
        { name: 'SOUTH TIMMINS MINING', page: 'projects-shining' as Page },
        { name: 'ROYALTY PORTFOLIO', page: 'projects-royalty' as Page },
      ],
    },
    {
      name: 'INVESTORS',
      submenu: [
        { name: 'STOCK INFORMATION', page: 'investors' as Page },
        { name: 'CORPORATE PRESENTATION', page: 'investors' as Page },
        { name: 'FACT SHEET', page: 'investors' as Page },
        { name: 'FINANCIAL STATEMENTS', page: 'investors' as Page },
      ],
    },
    { name: 'NEWS', page: 'news' as Page },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'bg-black/90 backdrop-blur-3xl py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button onClick={() => handleNavClick('home')} className="z-50 group flex items-center transition-transform hover:scale-105">
             <img 
               src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/07152334/ptx-metals.png" 
               alt="PTX Metals" 
               className={`h-6 md:h-10 transition-all duration-500 brightness-0 invert`}
             />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-12">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <button
                  onClick={() => item.page && handleNavClick(item.page)}
                  className="flex items-center text-[10px] font-black text-white/60 group-hover:text-[#e56417] tracking-[0.3em] uppercase py-2 transition-all"
                >
                  {item.name}
                  {item.submenu && <ChevronDown size={12} className="ml-2 opacity-30 group-hover:rotate-180 transition-transform" />}
                </button>

                {item.submenu && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-80 bg-[#0a0a0a] border border-white/10 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="p-4 grid grid-cols-1 gap-1">
                      {item.submenu.map((subItem) => (
                        <button
                          key={subItem.name}
                          onClick={() => handleNavClick(subItem.page)}
                          className="flex items-center justify-between px-6 py-4 text-[9px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-white hover:bg-white/5 transition-all group/item"
                        >
                          {subItem.name}
                          <ChevronRight size={12} className="opacity-0 group-hover/item:opacity-100 transition-all text-[#e56417]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            <button 
                onClick={() => handleNavClick('contact')}
                className="bg-[#e56417] text-white px-10 py-5 text-[9px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all shadow-xl active:scale-95"
            >
                CONTACT
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-4 text-white hover:text-[#e56417] transition-colors z-50"
          >
            {isMobileMenuOpen ? <X size={36} /> : <Menu size={36} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Fullscreen Overlay */}
      <div className={`xl:hidden fixed inset-0 bg-black transition-all duration-700 ease-in-out transform ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
          <div className="flex flex-col h-full p-10 pt-32 overflow-y-auto">
              <div className="space-y-12">
                  {navItems.map((item) => (
                      <div key={item.name} className="space-y-6">
                          <div className="mono text-[10px] font-black text-[#e56417] tracking-[0.5em] uppercase border-b border-white/10 pb-3">{item.name}</div>
                          <div className="flex flex-col space-y-6 pt-2">
                            {item.submenu ? item.submenu.map(sub => (
                                 <button key={sub.name} onClick={() => handleNavClick(sub.page)} className="text-4xl sm:text-5xl font-black text-white italic tracking-tighter text-left uppercase leading-none hover:text-[#e56417] transition-colors">
                                     {sub.name}
                                 </button>
                            )) : (
                                <button onClick={() => item.page && handleNavClick(item.page)} className="text-4xl sm:text-5xl font-black text-white italic tracking-tighter text-left uppercase leading-none hover:text-[#e56417] transition-colors">
                                    {item.name}
                                </button>
                            )}
                          </div>
                      </div>
                  ))}
              </div>
              
              <div className="mt-20 pt-10 border-t border-white/5 space-y-8">
                  <button 
                    onClick={() => handleNavClick('contact')}
                    className="w-full bg-[#e56417] text-white py-10 text-xs font-black uppercase tracking-[0.4em] shadow-2xl"
                  >
                      GET IN TOUCH
                  </button>
                  <div className="flex justify-center space-x-12 text-gray-500">
                    <Twitter size={24} />
                    <Linkedin size={24} />
                  </div>
              </div>
          </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
    const { navigateTo } = useNavigation();
    return (
        <footer className="bg-black text-gray-500 pt-40 pb-20 border-t border-white/5">
            <div className="container mx-auto px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
                    <div className="lg:col-span-5 space-y-12">
                        <img 
                            src="https://wp-platinex-2024.s3.ca-central-1.amazonaws.com/media/2024/04/07152334/ptx-metals.png" 
                            alt="PTX Metals" 
                            className="h-10 w-auto brightness-0 invert" 
                        />
                        <p className="text-lg sm:text-xl font-light leading-relaxed max-w-md italic">
                            Driving shareholder leverage through geological expertise and a portfolio of high-value critical mineral assets.
                        </p>
                        <div className="flex space-x-10">
                            <a href="#" className="hover:text-[#e56417] transition-colors"><Twitter size={24} /></a>
                            <a href="#" className="hover:text-[#e56417] transition-colors"><Linkedin size={24} /></a>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-2">
                        <h4 className="text-white text-[10px] font-black mb-10 uppercase tracking-[0.5em] mono">EXPLORE_INDEX</h4>
                        <ul className="space-y-4 text-[10px] font-bold uppercase tracking-[0.2em]">
                            <li><button onClick={() => navigateTo('projects-w2')} className="hover:text-white transition-colors">W2 PROJECT</button></li>
                            <li><button onClick={() => navigateTo('projects-shining')} className="hover:text-white transition-colors">SOUTH TIMMINS</button></li>
                            <li><button onClick={() => navigateTo('projects-royalty')} className="hover:text-white transition-colors">ROYALTIES</button></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="text-white text-[10px] font-black mb-10 uppercase tracking-[0.5em] mono">RESOURCES_LOG</h4>
                        <ul className="space-y-4 text-[10px] font-bold uppercase tracking-[0.2em]">
                            <li><button onClick={() => navigateTo('management')} className="hover:text-white transition-colors">EXECUTIVES</button></li>
                            <li><button onClick={() => navigateTo('investors')} className="hover:text-white transition-colors">DATA ROOM</button></li>
                            <li><button onClick={() => navigateTo('news')} className="hover:text-white transition-colors">PRESS HUB</button></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-white text-[10px] font-black mb-10 uppercase tracking-[0.5em] mono">HQ_LOCATION</h4>
                        <div className="space-y-4 text-[10px] font-medium leading-relaxed tracking-widest uppercase">
                            <p>130 KING ST W, SUITE 3680<br/>TORONTO, ON M5X 1B1</p>
                            <a href="mailto:gferron@ptxmetals.com" className="block text-[#e56417] font-black hover:underline">GFERRON@PTXMETALS.COM</a>
                            <p>+1-416-270-5042</p>
                        </div>
                    </div>
                </div>
                
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] font-black uppercase tracking-[0.4em] text-white/20 mono">
                    <p>&copy; 2025 PTX METALS INC. | TSXV: PTX</p>
                    <div className="flex flex-wrap justify-center gap-12 mt-8 md:mt-0">
                        <button onClick={() => navigateTo('cautionary')} className="hover:text-[#e56417] transition-colors">CAUTIONARY_NOTES</button>
                        <a href="#" className="hover:text-[#e56417] transition-colors">PRIVACY_POLICY</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
