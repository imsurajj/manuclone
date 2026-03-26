import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import { mockUser, mockQuickActions, mockToolIntegrations } from '../data/mock';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';
import {
  Bell,
  Sparkles,
  ChevronDown,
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
  LayoutGrid
} from 'lucide-react';

const quickActionIcons = {
  presentation: Presentation,
  globe: Globe,
  monitor: Monitor,
  palette: Palette,
  more: MoreHorizontal
};

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showIntegrations, setShowIntegrations] = useState(true);
  const creditsRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (creditsRef.current && !creditsRef.current.contains(e.target)) {
        setShowCredits(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSend = (msg) => {
    console.log('Task sent:', msg);
  };

  return (
    <div className="flex h-screen bg-[#1e1e22] overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 md:px-6 py-2.5 border-b border-[#2a2a2e] flex-shrink-0">
          <div className="flex items-center gap-2 pl-10 lg:pl-0">
            <span className="text-white text-sm font-medium">Manus 1.6 Lite</span>
            <ChevronDown size={14} className="text-gray-400" />
          </div>

          <div className="flex items-center gap-2">
            {/* Plan badge */}
            <div className="hidden sm:flex items-center gap-0 bg-[#2a2a2e] rounded-full px-0.5 py-0.5">
              <span className="text-gray-400 text-xs px-3">Free plan</span>
              <span className="text-blue-400 text-xs font-medium bg-[#1e1e22] px-3 py-1 rounded-full cursor-pointer hover:text-blue-300 transition-colors">Upgrade</span>
            </div>

            {/* Notifications */}
            <button className="p-2 rounded-full hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-colors relative">
              <Bell size={18} />
            </button>

            {/* Credits */}
            <div className="relative" ref={creditsRef}>
              <button
                onClick={() => { setShowCredits(!showCredits); setShowProfile(false); }}
                className="flex items-center gap-1.5 bg-[#2a2a2e] hover:bg-[#333] rounded-full px-3 py-1.5 transition-colors"
              >
                <Sparkles size={14} className="text-white" />
                <span className="text-white text-sm font-medium">300</span>
              </button>

              {/* Credits Popup */}
              {showCredits && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl p-4 shadow-2xl z-50 animate-slideDown">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-semibold">Free</span>
                    <button className="bg-white text-black text-xs font-medium px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors">
                      Upgrade
                    </button>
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

            {/* Avatar with Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => { setShowProfile(!showProfile); setShowCredits(false); }}
                className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-gray-500 transition-all duration-200"
              >
                <img src={mockUser.avatar} alt="User" className="w-full h-full object-cover" />
              </button>

              {/* Profile Dropdown */}
              {showProfile && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl shadow-2xl z-50 overflow-hidden animate-slideDown">
                  {/* User Info */}
                  <div className="px-4 py-3 flex items-center gap-3">
                    <img src={mockUser.avatar} alt="User" className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm font-medium">{mockUser.name}</div>
                      <div className="text-gray-500 text-xs truncate">{mockUser.email}</div>
                    </div>
                  </div>

                  {/* Plan + Credits */}
                  <div className="mx-3 mb-2 bg-[#333] rounded-lg p-3 border border-[#3a3a3e]/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-semibold text-sm">Free</span>
                      <button className="bg-white text-black text-xs font-medium px-3 py-1 rounded-full hover:bg-gray-200 transition-colors">
                        Upgrade
                      </button>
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

                  {/* Menu Items */}
                  <div className="px-1 py-1 border-t border-[#3a3a3e]">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-colors">
                      <LayoutGrid size={16} strokeWidth={1.8} />
                      <span>Personalization</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-colors">
                      <User size={16} strokeWidth={1.8} />
                      <span>Account</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-colors">
                      <Settings size={16} strokeWidth={1.8} />
                      <span>Settings</span>
                    </button>
                  </div>

                  <div className="px-1 py-1 border-t border-[#3a3a3e]">
                    <button className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-colors">
                      <div className="flex items-center gap-3">
                        <Home size={16} strokeWidth={1.8} />
                        <span>Homepage</span>
                      </div>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
                    </button>
                    <button className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-colors">
                      <div className="flex items-center gap-3">
                        <HelpCircle size={16} strokeWidth={1.8} />
                        <span>Get help</span>
                      </div>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
                    </button>
                    <button className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#333] rounded-lg transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText size={16} strokeWidth={1.8} />
                        <span>Docs</span>
                      </div>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
                    </button>
                  </div>

                  <div className="px-1 py-1 border-t border-[#3a3a3e]">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-[#333] rounded-lg transition-colors">
                      <LogOut size={16} strokeWidth={1.8} />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-4 pt-12 md:pt-20 pb-8">
            {/* Hero heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-white text-center mb-10">
              What can I do for you?
            </h1>

            {/* Chat Input */}
            <ChatInput
              placeholder="Assign a task or ask anything"
              onSend={handleSend}
            />

            {/* Connect Tools Bar */}
            {showIntegrations && (
              <div className="flex items-center justify-between mt-3 px-2">
                <div className="flex items-center gap-2">
                  <Link2 size={14} className="text-gray-500" />
                  <span className="text-gray-500 text-xs">Connect your tools to Manus</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {mockToolIntegrations.map((tool) => (
                      <div
                        key={tool.id}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                        style={{ backgroundColor: tool.color + '22', color: tool.color }}
                      >
                        {tool.name[0]}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowIntegrations(false)}
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {mockQuickActions.map((action) => {
                const Icon = quickActionIcons[action.icon] || MoreHorizontal;
                return (
                  <button
                    key={action.id}
                    className="flex items-center gap-2 px-3.5 py-2 bg-[#1e1e22] border border-[#2a2a2e] rounded-full text-[13px] text-gray-300 hover:text-white hover:bg-[#2a2a2e] hover:border-[#3a3a3e] transition-all duration-200"
                  >
                    <Icon size={15} />
                    {action.label}
                  </button>
                );
              })}
            </div>

            {/* Download Card */}
            <div className="mt-8 bg-[#2a2a2e] border border-[#3a3a3e] rounded-2xl p-5 flex items-center gap-4 hover:border-[#4a4a4e] transition-colors">
              <div className="flex-1">
                <h3 className="text-white font-semibold text-sm mb-1">Download Manus for Windows or macOS</h3>
                <p className="text-gray-500 text-xs">Access local files and work seamlessly with your desktop.</p>
              </div>
              <div className="w-20 h-16 bg-[#333] rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                <div className="text-center">
                  <div className="text-[8px] text-gray-400 font-serif italic">What can I do for you?</div>
                  <div className="flex gap-0.5 mt-1 justify-center">
                    <div className="w-1 h-1 rounded-full bg-red-400" />
                    <div className="w-1 h-1 rounded-full bg-yellow-400" />
                    <div className="w-1 h-1 rounded-full bg-green-400" />
                    <div className="w-1 h-1 rounded-full bg-blue-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
