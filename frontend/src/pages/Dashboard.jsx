import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import { mockUser, mockQuickActions, mockToolIntegrations } from '../data/mock';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';
import {
  Bell,
  Sparkles,
  ChevronDown,
  Presentation,
  Globe,
  Monitor,
  Palette,
  MoreHorizontal,
  Link2,
  X,
  HelpCircle,
  Calendar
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
  const [showIntegrations, setShowIntegrations] = useState(true);
  const creditsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (creditsRef.current && !creditsRef.current.contains(e.target)) {
        setShowCredits(false);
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
        <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-[#2a2a2e] flex-shrink-0">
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
                onClick={() => setShowCredits(!showCredits)}
                className="flex items-center gap-1.5 bg-[#2a2a2e] hover:bg-[#333] rounded-full px-3 py-1.5 transition-colors"
              >
                <Sparkles size={14} className="text-white" />
                <span className="text-white text-sm font-medium">300</span>
              </button>

              {/* Credits Popup */}
              {showCredits && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl p-4 shadow-xl z-50">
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
                      View usage <ChevronDown size={12} className="-rotate-90" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <button className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-gray-500 transition-colors">
              <img
                src={mockUser.avatar}
                alt="User"
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </header>

        {/* Main Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-4 pt-16 md:pt-24 pb-8">
            {/* Hero heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-white text-center mb-12">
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
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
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
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#1e1e22] border border-[#2a2a2e] rounded-full text-sm text-gray-300 hover:text-white hover:bg-[#2a2a2e] hover:border-[#3a3a3e] transition-all"
                  >
                    <Icon size={16} />
                    {action.label}
                  </button>
                );
              })}
            </div>

            {/* Personalize Card */}
            <div className="mt-8 bg-[#2a2a2e] border border-[#3a3a3e] rounded-2xl p-5 flex items-center gap-4">
              <div className="flex-1">
                <h3 className="text-white font-semibold text-base mb-1">Personalize your Manus</h3>
                <p className="text-gray-500 text-sm">Let Manus know more about you.</p>
              </div>
              <div className="w-20 h-20 bg-[#3a3a3e] rounded-lg flex items-center justify-center flex-shrink-0">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-gray-600 rounded" />
                    <div className="w-3 h-3 bg-gray-600 rounded" />
                  </div>
                  <div className="w-8 h-1.5 bg-gray-600 rounded" />
                  <div className="w-6 h-1.5 bg-gray-600 rounded" />
                </div>
              </div>
            </div>

            {/* Pagination dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-2 h-2 rounded-full bg-white" />
              <div className="w-2 h-2 rounded-full bg-gray-600" />
              <div className="w-2 h-2 rounded-full bg-gray-600" />
              <div className="w-2 h-2 rounded-full bg-gray-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
