import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import ManusLogo, { ManusWordmark } from './ManusLogo';

const Navbar = () => {
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Lock scrolling when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const closeMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
            <nav className="sticky top-0 z-50 w-full bg-[#F3F3F3]/80 backdrop-blur-md">
                {/* Desktop Nav */}
                <div className="hidden md:flex max-w-[1080px] mx-auto w-full items-center justify-between py-3 px-6">
                    <a href="/" className="flex items-center gap-0.5" aria-label="Home">
                        <ManusLogo size={32} color="#1a1a1a" />
                        <ManusWordmark height={32} color="#1a1a1a" />
                    </a>
                    <div className="flex items-center h-full gap-8" role="navigation">
                        <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Features</a>
                        <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Resources</a>

                        {/* Dropdown Menu Trigger */}
                        <div className="relative group flex items-center h-full py-4 -my-4 cursor-pointer">
                            <a href="#" className="flex items-center gap-1 text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">
                                Integrations <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                            </a>

                            {/* Simple Dropdown Panel */}
                            <div className="absolute top-[60px] left-[50%] -translate-x-1/2 w-[720px] bg-white shadow-[0px_16px_48px_0px_rgba(0,0,0,0.08)] rounded-2xl border border-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300 transform translate-y-[-10px] h-auto p-8 cursor-default">
                                <div className="grid grid-cols-5 gap-8">
                                    <div className="col-span-2 pr-6 border-r border-black/5">
                                        <h3 className="text-2xl font-serif text-[#1a1a1a] leading-tight">Integrated with 250+ Providers</h3>
                                        <button className="mt-8 px-4 py-2 rounded-full border border-black/10 text-sm text-[#1a1a1a] font-medium hover:bg-black/5 transition-colors flex items-center gap-1">See all <ArrowRight size={14} /></button>
                                    </div>
                                    <div className="col-span-3 grid grid-cols-2 gap-y-6 gap-x-6">
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#6CC04A] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">b</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">BambooHR</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#0071CE] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">P</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">Paychex</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#F4B41A] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">R</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">Rippling</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#FF5C35] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">H</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">HiBob</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#FF7F45] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">P</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">Paycor</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#2C2E3C] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">T</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">TriNet (Zenefits)</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#FF3B30] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">G</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">Gusto</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#ED6124] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">P</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">Paylocity</span></div>
                                        <div className="flex items-center gap-3"><div className="w-5 h-5 flex-shrink-0 bg-[#005151] rounded-sm text-white flex items-center justify-center text-[10px] font-bold">U</div><span className="text-[13px] text-[#333] font-medium hover:text-[#1a1a1a] transition-colors cursor-pointer">UKG Pro</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Events</a>
                        <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Pricing</a>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigate('/login')}
                            className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium bg-[#1a1a1a] text-white hover:opacity-90 transition-opacity"
                        >
                            Sign in
                        </button>
                        <button
                            onClick={() => navigate('/login')}
                            className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium border border-[#d0d0d0] text-[#1a1a1a] bg-transparent hover:bg-black/5 transition-colors"
                        >
                            Sign up
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                <div className="flex md:hidden max-w-[1080px] mx-auto w-full items-center justify-between py-3 px-6 relative z-50 bg-[#F3F3F3]">
                    <a href="/" className="flex items-center gap-0.5" aria-label="Home">
                        <ManusLogo size={28} color="#1a1a1a" />
                        <ManusWordmark height={28} color="#1a1a1a" />
                    </a>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/login')}
                            className="h-8 px-3 rounded-lg text-sm font-medium bg-[#1a1a1a] text-white hover:opacity-90 transition-opacity"
                        >
                            Get Started
                        </button>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="relative w-8 h-8 flex justify-center items-center text-[#1a1a1a] hover:bg-black/5 rounded-md transition-colors"
                            aria-expanded={isMobileMenuOpen}
                            aria-label="Toggle navigation"
                        >
                            <Menu size={24} className={`absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />
                            <X size={24} className={`absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                <div
                    className={`md:hidden absolute left-0 right-0 top-full bg-[#F3F3F3] z-50 border-t border-black/5 overflow-hidden transition-all duration-300 ease-in-out shadow-lg outline-none ${isMobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 border-transparent'
                        }`}
                    role="menu"
                >
                    <div className="flex flex-col p-6 gap-6">
                        <a href="#" className="font-medium text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity" onClick={closeMenu} role="menuitem">Features</a>
                        <a href="#" className="font-medium text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity" onClick={closeMenu} role="menuitem">Resources</a>
                        <a href="#" className="font-medium text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity" onClick={closeMenu} role="menuitem">Events</a>
                        <a href="#" className="font-medium text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity" onClick={closeMenu} role="menuitem">Business</a>
                        <a href="#" className="font-medium text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity" onClick={closeMenu} role="menuitem">Pricing</a>
                    </div>
                </div>
            </nav>

            {/* Backdrop for Mobile Menu */}
            {isMobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity"
                    onClick={closeMenu}
                    aria-hidden="true"
                />
            )}
        </>
    );
};

export default Navbar;
