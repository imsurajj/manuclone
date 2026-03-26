import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ManusLogo from '../components/ManusLogo';
import { footerLinks } from '../data/mock';
import { Presentation, Globe, Monitor, Palette } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');

  const quickActions = [
    { label: 'Create slides', icon: 'presentation' },
    { label: 'Build website', icon: 'globe' },
    { label: 'Develop desktop apps', icon: 'monitor' },
    { label: 'Design', icon: 'palette' },
    { label: 'More', icon: null }
  ];

  return (
    <div className="min-h-screen bg-[#141416] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#141416]/80 backdrop-blur-md border-b border-[#2a2a2e]/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ManusLogo size={28} className="text-white" />
            <span className="text-white font-semibold text-xl">manus</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Sign up
            </button>
          </div>
        </div>
      </nav>

      {/* Meta banner */}
      <div className="pt-20">
        <div className="text-center py-3">
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors underline decoration-gray-600">
            Manus is now part of Meta &mdash; bringing AI to businesses worldwide
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 pt-20 md:pt-32 pb-20">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic text-center mb-12 leading-tight">
          What can I do for you?
        </h1>

        {/* Input area */}
        <div className="w-full max-w-2xl">
          <div className="bg-[#2a2a2e] border border-[#3a3a3e] rounded-2xl p-1">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Assign a task or ask anything"
              rows={3}
              className="w-full bg-transparent text-white placeholder-gray-500 resize-none outline-none p-4 text-base"
            />
            <div className="flex items-center justify-between px-3 pb-3">
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                </button>
                <button className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                </button>
                <button className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
                </button>
                <button className="p-2 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="p-2 rounded-full bg-[#3a3a3e] text-gray-500 hover:bg-white hover:text-black transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {quickActions.map((action, idx) => {
            const iconMap = { presentation: Presentation, globe: Globe, monitor: Monitor, palette: Palette };
            const Icon = iconMap[action.icon];
            return (
              <button
                key={idx}
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#1e1e22] border border-[#2a2a2e] rounded-full text-sm text-gray-300 hover:text-white hover:bg-[#2a2a2e] hover:border-[#3a3a3e] transition-all"
              >
                {Icon && <Icon size={16} />}
                {action.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Tagline section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif">
            <span className="text-white">Less structure, </span>
            <br className="hidden md:block" />
            <span className="text-white">more intelligence.</span>
          </h2>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2e] px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8">
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Product</h3>
              <ul className="space-y-2.5">
                {footerLinks.product.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Resources</h3>
              <ul className="space-y-2.5">
                {footerLinks.resources.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Community</h3>
              <ul className="space-y-2.5">
                {footerLinks.community.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Compare</h3>
              <ul className="space-y-2.5">
                {footerLinks.compare.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Download</h3>
              <ul className="space-y-2.5">
                {footerLinks.download.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Business</h3>
              <ul className="space-y-2.5">
                {footerLinks.business.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Language & Copyright */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-12 pt-8 border-t border-[#2a2a2e]">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
              English
            </div>
            <p className="text-sm text-gray-500 mt-4 sm:mt-0">\u00a9 2026 Meta</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
