import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import ManusLogo from './ManusLogo';

const integrationGroups = [
  {
    title: 'Communication',
    items: ['WhatsApp', 'Slack', 'Gmail']
  },
  {
    title: 'Workspace',
    items: ['Drive', 'Dropbox', 'Notion']
  },
  {
    title: 'Automation',
    items: ['Zapier', 'Make', 'Calendar']
  }
];

const Navbar = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopIntegrationsOpen, setIsDesktopIntegrationsOpen] = useState(false);
  const [isMobileIntegrationsOpen, setIsMobileIntegrationsOpen] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      setIsDesktopIntegrationsOpen(false);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, [isMobileMenuOpen]);

  const openDesktopDropdown = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    setIsDesktopIntegrationsOpen(true);
  };

  const closeDesktopDropdown = () => {
    closeTimerRef.current = setTimeout(() => {
      setIsDesktopIntegrationsOpen(false);
    }, 120);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-[#F3F3F3]/82 text-[#1a1a1a] backdrop-blur-md">
        <div className="hidden md:flex max-w-[1080px] mx-auto w-full items-center justify-between py-3 px-6">
          <a href="/" className="flex items-center gap-0.5" aria-label="Home">
            <ManusLogo size={32} color="#1a1a1a" />
            <span className="text-lg font-semibold tracking-[-0.04em] text-[#1a1a1a]">Noctra</span>
          </a>

          <div className="flex items-center h-full gap-5" role="navigation">
            <button
              type="button"
              onClick={() => navigate('/features')}
              className="text-sm text-[#1a1a1a] transition-opacity duration-200 hover:opacity-70"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => navigate('/memory')}
              className="text-sm text-[#1a1a1a] transition-opacity duration-200 hover:opacity-70"
            >
              Memory
            </button>

            <div
              className="relative"
              onMouseEnter={openDesktopDropdown}
              onMouseLeave={closeDesktopDropdown}
            >
              <button
                type="button"
                className="flex items-center gap-0.5 text-sm text-[#1a1a1a] transition-opacity duration-200 hover:opacity-70"
              >
                <span className="translate-y-[0.5px]">Integrations</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ease-out ${
                    isDesktopIntegrationsOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>

              <div
                className={`absolute left-1/2 top-[36px] z-50 w-[720px] -translate-x-1/2 transition-all duration-200 ease-out ${
                  isDesktopIntegrationsOpen
                    ? 'translate-y-0 opacity-100 pointer-events-auto'
                    : 'translate-y-1 opacity-0 pointer-events-none'
                }`}
              >
                <div className="rounded-[26px] border border-black/8 bg-white p-3 shadow-[0px_24px_60px_rgba(0,0,0,0.10)]">
                  <div className="grid grid-cols-[1.2fr_1.8fr] gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/integrations')}
                      className="group overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,#1d1d21_0%,#2c3e50_100%)] p-5 text-left text-white transition-transform duration-200 hover:scale-[1.01]"
                    >
                      <div className="mb-10 flex h-24 w-full items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
                          <div className="h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.65)]" />
                        </div>
                        <div className="h-16 w-16 rounded-full bg-white/10 blur-2xl" />
                      </div>
                      <div className="space-y-2">
                        <div className="text-[11px] uppercase tracking-[0.18em] text-white/60">Featured</div>
                        <div className="text-xl font-semibold leading-tight">Explore 250+ integrations</div>
                        <div className="text-sm text-white/70">Connect your tools, files, and workflows in one place.</div>
                        <div className="inline-flex items-center gap-2 pt-2 text-sm text-white">
                          <span>See all integrations</span>
                          <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45" />
                        </div>
                      </div>
                    </button>

                    <div className="grid grid-cols-3 gap-2">
                      {integrationGroups.map((group) => (
                        <div key={group.title} className="rounded-[20px] bg-[#f8f8f8] p-2">
                          <div className="px-2 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#999]">
                            {group.title}
                          </div>
                          <div className="space-y-1">
                            {group.items.map((item) => (
                              <button
                                key={item}
                                type="button"
                                onClick={() => navigate('/integrations')}
                                className="group flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] text-[#1a1a1a] transition-colors duration-200 hover:bg-white"
                              >
                                <span>{item}</span>
                                <ArrowUpRight
                                  size={13}
                                  className="text-[#999] transition-transform duration-200 group-hover:rotate-45"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/integrations')}
              className="text-sm text-[#1a1a1a] transition-opacity duration-200 hover:opacity-70"
            >
              Integrations
            </button>
            <button
              type="button"
              onClick={() => navigate('/pricing')}
              className="text-sm text-[#1a1a1a] transition-opacity duration-200 hover:opacity-70"
            >
              Pricing
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/login')}
              className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium bg-[#1a1a1a] text-white transition-opacity hover:opacity-90"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/login')}
              className="h-8 min-w-[64px] px-2 rounded-lg border border-[#d0d0d0] bg-transparent text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-black/5"
            >
              Sign up
            </button>
          </div>
        </div>

        <div className="relative z-50 mx-auto flex w-full max-w-[1080px] items-center justify-between bg-[#F3F3F3] px-6 py-3 md:hidden">
          <a href="/" className="flex items-center gap-0.5" aria-label="Home">
            <ManusLogo size={28} color="#1a1a1a" />
            <span className="text-base font-semibold tracking-[-0.04em] text-[#1a1a1a]">Noctra</span>
          </a>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="h-8 rounded-lg bg-[#1a1a1a] px-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Get Started
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative flex h-8 w-8 items-center justify-center rounded-md text-[#1a1a1a] transition-colors hover:bg-black/5"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation"
            >
              <Menu size={24} className={`absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />
              <X size={24} className={`absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} />
            </button>
          </div>
        </div>

        <div
          className={`md:hidden absolute left-0 right-0 top-full z-50 overflow-hidden transition-all duration-300 ease-in-out shadow-lg ${
            isMobileMenuOpen ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0 border-transparent'
          } border-t border-black/5 bg-[#F3F3F3] text-[#1a1a1a]`}
          role="menu"
        >
          <div className="flex flex-col p-6 gap-3">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                navigate('/features');
              }}
              className="text-left text-sm text-[#1a1a1a] transition-opacity hover:opacity-70"
              role="menuitem"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                navigate('/memory');
              }}
              className="text-left text-sm text-[#1a1a1a] transition-opacity hover:opacity-70"
              role="menuitem"
            >
              Memory
            </button>

            <button
              type="button"
              onClick={() => setIsMobileIntegrationsOpen((prev) => !prev)}
              className="flex items-center justify-between py-0.5 text-sm text-[#1a1a1a]"
            >
              <span>Integrations</span>
              <ChevronDown
                size={15}
                className={`text-[#666] transition-transform duration-300 ${
                  isMobileIntegrationsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isMobileIntegrationsOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="mt-2 ml-2 flex flex-col gap-2 border-l border-black/10 pl-4">
                {integrationGroups.flatMap((group) => group.items).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      closeMobileMenu();
                      navigate('/integrations');
                    }}
                    className="rounded-lg py-0.5 pr-2 text-left text-[13px] text-[#666] transition-colors hover:text-[#1a1a1a]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                navigate('/integrations');
              }}
              className="text-left text-sm text-[#1a1a1a] transition-opacity hover:opacity-70"
              role="menuitem"
            >
              Integrations
            </button>
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                navigate('/pricing');
              }}
              className="text-left text-sm text-[#1a1a1a] transition-opacity hover:opacity-70"
              role="menuitem"
            >
              Pricing
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Navbar;
