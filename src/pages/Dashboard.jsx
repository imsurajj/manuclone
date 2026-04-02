import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import ModelSelector from '../components/ModelSelector';
import { mockUser, mockQuickActions, mockToolIntegrations } from '../data/mock';
import { createChatSession } from '../lib/chat-store';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';
import {
  Bell,
  Sparkles,
  ChevronRight,
  Presentation,
  Globe,
  Monitor,
  Palette,
  MoreHorizontal,
  Link2,
  X,
  HelpCircle,
  Calendar,
  User,
  Settings,
  Home,
  FileText,
  LogOut,
  LayoutGrid,
  Download
} from 'lucide-react';

const quickActionIcons = {
  presentation: Presentation,
  globe: Globe,
  monitor: Monitor,
  palette: Palette,
  more: MoreHorizontal
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showIntegrations, setShowIntegrations] = useState(true);
  const creditsRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (creditsRef.current && !creditsRef.current.contains(e.target)) setShowCredits(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSend = (msg) => {
    const chatId = createChatSession(msg);
    navigate('/app/agents', { state: { initialMessage: msg, chatId } });
  };

  return (
    <div className="flex h-[100dvh] bg-[#1e1e22] overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="z-20 flex flex-shrink-0 items-center justify-between border-b border-[#2a2a2e] bg-[#1e1e22]/95 px-4 py-2.5 backdrop-blur md:px-6">
          <div className="flex items-center gap-2 pl-10 lg:pl-0">
            <ModelSelector />
          </div>

          <div className="flex items-center gap-2">
            {/* Plan badge */}
            <div className="hidden sm:flex items-center gap-0 bg-[#2a2a2e] rounded-full px-0.5 py-0.5">
              <span className="text-gray-400 text-xs px-3">Free plan</span>
              <span className="text-blue-400 text-xs font-medium bg-[#1e1e22] px-3 py-1 rounded-full cursor-pointer hover:text-blue-300 transition-colors">Upgrade</span>
            </div>

            {/* Notifications */}
            <button className="p-2 rounded-full hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-all duration-200 relative">
              <Bell size={18} />
            </button>

            {/* Credits */}
            <div className="relative" ref={creditsRef}>
              <button
                onClick={() => { setShowCredits(!showCredits); setShowProfile(false); }}
                className="flex items-center gap-1.5 bg-[#2a2a2e] border border-[#3a3a3e] hover:border-[#4a4a4e] rounded-full px-3 py-1.5 transition-all duration-200"
              >
                <Sparkles size={14} className="text-white" />
                <span className="text-white text-sm font-medium">300</span>
              </button>

              {showCredits && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl p-4 shadow-2xl z-50 animate-slideDown">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-semibold">Free</span>
                    <button className="bg-white text-black text-xs font-medium px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors">Upgrade</button>
                  </div>
                  <div className="border-t border-dashed border-[#3a3a3e] mb-3" />
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sparkles size={14} className="text-white" />
                          <span className="text-white text-sm font-medium">Credits</span>
                          <HelpCircle size={12} className="text-gray-500" />
                        </div>
                        <span className="text-white text-sm">0</span>
                      </div>
                      <div className="flex items-center justify-between mt-1 pl-6">
                        <span className="text-gray-500 text-xs">Free credits</span>
                        <span className="text-gray-500 text-xs">0</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-white" />
                          <span className="text-white text-sm font-medium">Daily refresh credits</span>
                          <HelpCircle size={12} className="text-gray-500" />
                        </div>
                        <span className="text-white text-sm">300</span>
                      </div>
                      <div className="mt-1 pl-6">
                        <span className="text-gray-500 text-xs">Refresh to 300 at 00:30 every day</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#3a3a3e]">
                    <button className="text-white text-sm hover:text-gray-300 transition-colors flex items-center gap-1">
                      View usage <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => { setShowProfile(!showProfile); setShowCredits(false); }}
                className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-gray-500 transition-all duration-200 hover:scale-105"
              >
                <img src={mockUser.avatar} alt="User" className="w-full h-full object-cover" />
              </button>

              {showProfile && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl shadow-2xl z-50 overflow-hidden animate-slideDown">
                  <div className="px-4 py-3 flex items-center gap-3">
                    <img src={mockUser.avatar} alt="User" className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm font-medium">{mockUser.name}</div>
                      <div className="text-gray-500 text-xs truncate">{mockUser.email}</div>
                    </div>
                  </div>
                  <div className="mx-3 mb-2 bg-[#333] rounded-lg p-3 border border-[#3a3a3e]/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-semibold text-sm">Free</span>
                      <button className="bg-white text-black text-xs font-medium px-3 py-1 rounded-full hover:bg-gray-200 transition-colors">Upgrade</button>
                    </div>
                    <div className="border-t border-dashed border-[#444] mb-2" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Sparkles size={13} className="text-white" />
                        <span className="text-white text-sm font-medium">Credits</span>
                        <HelpCircle size={11} className="text-gray-500" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-white text-sm">300</span>
                        <ChevronRight size={12} className="text-gray-500" />
                      </div>
                    </div>
                  </div>
                  <div className="px-1 py-1 border-t border-[#3a3a3e]">
                    {[
                      { icon: LayoutGrid, label: 'Personalization' },
                      { icon: User, label: 'Account' },
                      { icon: Settings, label: 'Settings' },
                    ].map((item, i) => (
                      <button key={i} className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-all duration-200 hover:translate-x-[2px]">
                        <item.icon size={15} strokeWidth={1.8} />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="px-1 py-1 border-t border-[#3a3a3e]">
                    {[
                      { icon: Home, label: 'Homepage' },
                      { icon: HelpCircle, label: 'Get help' },
                      { icon: FileText, label: 'Docs' },
                    ].map((item, i) => (
                      <button key={i} className="w-full flex items-center justify-between px-3 py-2 text-[13px] text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-all duration-200 hover:translate-x-[2px]">
                        <div className="flex items-center gap-3">
                          <item.icon size={15} strokeWidth={1.8} />
                          <span>{item.label}</span>
                        </div>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
                      </button>
                    ))}
                  </div>
                  <div className="px-1 py-1 border-t border-[#3a3a3e]">
                    <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-red-400 hover:text-red-300 hover:bg-[#333] rounded-lg transition-all duration-200">
                      <LogOut size={15} strokeWidth={1.8} />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Area */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <div className="max-w-2xl mx-auto px-4 pt-12 md:pt-20 pb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-white text-center mb-10 animate-fadeIn">
              What can I do for you?
            </h1>

            <div className="relative">
              <ChatInput placeholder="Assign a task or ask anything" onSend={handleSend} />

              {showIntegrations && (
                <div className="mx-3 -mt-1.5 rounded-b-[22px] border border-t-0 border-[#3a3a3e] bg-[linear-gradient(180deg,rgba(42,42,46,0.96)_0%,rgba(34,34,38,0.98)_100%)] px-3 py-2.5 animate-fadeIn" style={{ animationDelay: '200ms' }}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#34343a]">
                        <Link2 size={13} className="text-gray-400" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-gray-300">Connected tools</div>
                        <div className="text-[10px] text-gray-500 truncate">Attach apps and files directly from the composer</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {mockToolIntegrations.map((tool) => (
                          <div key={tool.id} className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold hover:scale-110 transition-transform duration-200 cursor-pointer border border-white/5" style={{ backgroundColor: tool.color + '22', color: tool.color }}>{tool.name[0]}</div>
                        ))}
                      </div>
                      <button onClick={() => setShowIntegrations(false)} className="text-gray-500 hover:text-white transition-colors">
                        <X size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {mockQuickActions.map((action, idx) => {
                const Icon = quickActionIcons[action.icon] || MoreHorizontal;
                return (
                  <button
                    key={action.id}
                    className="flex items-center gap-2 px-3.5 py-2 bg-[#1e1e22] border border-[#2a2a2e] rounded-full text-[13px] text-gray-300 hover:text-white hover:bg-[#2a2a2e] hover:border-[#3a3a3e] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                    style={{ animation: 'fadeIn 0.4s ease-out forwards', animationDelay: `${idx * 60}ms`, opacity: 0 }}
                  >
                    <Icon size={15} />
                    {action.label}
                  </button>
                );
              })}
            </div>

            {/* Download + Personalize Cards */}
            <div className="mt-8 space-y-3">
              <div className="bg-[#2a2a2e] border border-[#3a3a3e] rounded-2xl p-4 flex items-center gap-4 hover:border-[#4a4a4e] transition-all duration-200 cursor-pointer group">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-sm mb-0.5 group-hover:translate-x-[2px] transition-transform duration-200">Download Manus for Windows or macOS</h3>
                  <p className="text-gray-500 text-xs">Access local files and work seamlessly with your desktop.</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#333] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a3a3e] transition-colors">
                  <Download size={18} className="text-gray-400" />
                </div>
              </div>
              <div className="bg-[#2a2a2e] border border-[#3a3a3e] rounded-2xl p-4 flex items-center gap-4 hover:border-[#4a4a4e] transition-all duration-200 cursor-pointer group">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-sm mb-0.5 group-hover:translate-x-[2px] transition-transform duration-200">Personalize your Manus</h3>
                  <p className="text-gray-500 text-xs">Let Manus know more about you.</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#333] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a3a3e] transition-colors">
                  <User size={18} className="text-gray-400" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600 hover:bg-gray-400 transition-colors cursor-pointer" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600 hover:bg-gray-400 transition-colors cursor-pointer" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600 hover:bg-gray-400 transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
