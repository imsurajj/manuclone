import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import { appendChatMessage, createChatSession, getChatMessages, markChatComplete } from '../lib/chat-store';
import ManusLogo from '../components/ManusLogo';
import {
  Bell,
  ChevronDown,
  CreditCard,
  ArrowUpRight,
  FileText,
  LogOut,
  PanelLeftOpen,
  Settings,
  UserCircle2,
  X
} from 'lucide-react';

const TypingIndicator = () => (
  <div className="flex items-start gap-3 animate-msgIn">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-2">
        <ManusLogo size={18} color="white" />
        <span className="text-white font-semibold text-sm">manus</span>
      </div>
      <div className="pl-7 flex items-center gap-1.5">
        <div className="typing-dot" style={{ animationDelay: '0ms' }} />
        <div className="typing-dot" style={{ animationDelay: '150ms' }} />
        <div className="typing-dot" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  </div>
);

const ChatPage = () => {
  const navigate = useNavigate();
  const routeLocation = useLocation();
  const [searchParams] = useSearchParams();
  const chatId = searchParams.get('chatId') || routeLocation.state?.chatId;
  const isFreshChat = searchParams.get('fresh') === '1' || routeLocation.state?.freshChat;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [messages, setMessages] = useState(() => getChatMessages(chatId, []));
  const [isTyping, setIsTyping] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);
  const initialHandled = useRef(false);
  const greetedChatIdsRef = useRef(new Set());
  const currentCredits = 300;
  const upgradePlans = [
    {
      name: 'Free',
      price: '$0',
      detail: 'For solo testing and lightweight usage.',
      cta: 'Free plan',
      highlights: ['300 daily credits', 'Basic chat and uploads', 'Saved chat history']
    },
    {
      name: 'Pro',
      price: '$24',
      detail: 'For founders who want stronger context and speed.',
      cta: 'Pro plan',
      highlights: ['More credits', 'Longer memory', 'Priority responses']
    },
    {
      name: 'Team',
      price: '$79',
      detail: 'For shared founder and team workflows.',
      cta: 'Team plan',
      highlights: ['Shared workspaces', 'Admin controls', 'Team context']
    }
  ];
  const notifications = [
    {
      title: 'Workflow ready',
      body: 'Your latest studio flow can be launched from the next request.',
      time: '2m ago'
    },
    {
      title: 'Context updated',
      body: 'A new file was attached to your workspace context.',
      time: '12m ago'
    },
    {
      title: 'AI summary complete',
      body: 'The last chat has been summarized and stored.',
      time: '1h ago'
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isFreshChat) {
      setMessages([]);
    } else {
      setMessages(getChatMessages(chatId, []));
    }
    initialHandled.current = false;
  }, [chatId, isFreshChat]);

  useEffect(() => {
    if (routeLocation.state?.initialMessage && !initialHandled.current && !chatId) {
      initialHandled.current = true;
      const timer = setTimeout(() => {
        handleSend(routeLocation.state.initialMessage);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [routeLocation.state, chatId]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
      if (showUpgradeModal) {
        const modal = document.getElementById('upgrade-modal');
        if (modal && !modal.contains(event.target)) {
          setShowUpgradeModal(false);
        }
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showUpgradeModal]);

  const mockResponses = [
    "I'm working on that for you. Let me look into it!",
    "Great question. Let me research that and get back to you with a detailed answer.",
    "I understand what you need. Let me break this down step by step for you.",
    "I've found some useful direction here. Here's what I discovered.",
    "That's a strong direction. Let me help you get started right away.",
    "I'm on it. Give me a moment to put together a clear response.",
    "Sure. I'll analyze this and give you actionable next steps.",
    "Let me dive into this and come back with a thorough answer."
  ];

  const sendGreetingForChat = (targetChatId) => {
    if (!targetChatId || greetedChatIdsRef.current.has(targetChatId)) return;

    greetedChatIdsRef.current.add(targetChatId);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const greetingMsg = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        content: "I've started a new chat for you. Share more detail, upload files, or ask a follow-up whenever you're ready.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, greetingMsg]);
      appendChatMessage(targetChatId, greetingMsg);
      markChatComplete(targetChatId);
    }, 850);
  };

  useEffect(() => {
    const hasSingleUserMessage = messages.length === 1 && messages[0]?.role === 'user';
    const hasAssistantMessage = messages.some((message) => message.role === 'assistant');

    if (chatId && hasSingleUserMessage && !hasAssistantMessage && !isTyping) {
      sendGreetingForChat(chatId);
    }
  }, [chatId, messages, isTyping]);

  const handleSend = (msg) => {
    if (!chatId) {
      const newChatId = createChatSession(msg);
      navigate(`/app?chatId=${newChatId}`, { replace: true });
      return;
    }

    const newMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      timestamp: new Date()
    };
    setMessages((prev) => [...prev, newMsg]);
    appendChatMessage(chatId, newMsg);
    setIsTyping(true);

    const typingDelay = 1200 + Math.random() * 1800;
    setTimeout(() => {
      setIsTyping(false);
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const botMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: randomResponse,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMsg]);
      appendChatMessage(chatId, botMsg);
      markChatComplete(chatId);
    }, typingDelay);
  };

  return (
    <div className="flex h-[100dvh] bg-[#1e1e22] overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        mobileOpen={mobileSidebarOpen}
        onMobileToggle={setMobileSidebarOpen}
        showMobileToggle={false}
        showDesktopToggle={false}
      />

      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <header className="z-20 flex flex-shrink-0 items-center justify-between border-b border-[#2a2a2e] bg-[#1e1e22]/95 px-4 py-2.5 backdrop-blur md:px-6">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                  setMobileSidebarOpen(true);
                } else {
                  setSidebarCollapsed((current) => !current);
                }
              }}
              className="inline-flex items-center justify-center p-0 text-gray-400 transition-colors hover:text-white"
              aria-label="Toggle sidebar"
            >
              <PanelLeftOpen size={16} />
            </button>
            <span className="text-white text-sm font-medium">Chat</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#2f2f34] bg-[#232327] px-3 py-1.5 text-xs text-gray-300">
              <CreditCard size={13} className="text-gray-400" />
              <span>{currentCredits} credits</span>
            </div>

            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#3a3a40] bg-[#2a2a2e] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#333338]"
            >
              <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-gray-200">
                Free
              </span>
              <span>Upgrade</span>
            </button>

            <div className="relative" ref={notificationsRef}>
              <button
                type="button"
                onClick={() => setShowNotifications((current) => !current)}
                className="relative rounded-md p-2 text-gray-400 transition-all duration-200 hover:bg-[#2a2a2e] hover:text-white"
              >
                <Bell size={16} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-400" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-md border border-[#303036] bg-[#222226] shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition-all duration-200 ease-out">
                  <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                    <div>
                      <div className="text-sm font-medium text-white">Notifications</div>
                      <div className="text-[11px] text-gray-500">Recent updates</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="rounded-md p-1 text-gray-500 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <div className="p-2">
                    {notifications.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        className="group flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left transition-colors duration-200 hover:bg-white/5"
                      >
                        <div className="mt-1 h-2 w-2 rounded-full bg-white/30 transition-colors group-hover:bg-white/60" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-sm font-medium text-white">{item.title}</div>
                            <span className="text-[10px] uppercase tracking-[0.12em] text-gray-500">{item.time}</span>
                          </div>
                          <div className="mt-0.5 text-xs leading-5 text-gray-500">{item.body}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setShowProfileMenu((current) => !current)}
                className="flex items-center gap-2 rounded-md border border-[#2f2f34] bg-[#232327] px-2.5 py-1.5 text-sm text-white transition-colors hover:bg-[#2a2a2e]"
              >
                <UserCircle2 size={17} className="text-gray-300" />
                <ChevronDown
                  size={13}
                  className={`text-gray-500 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`}
                />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-md border border-[#303036] bg-[#222226] shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Settings size={14} />
                    Account
                  </button>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 border-t border-white/10 px-3 py-2.5 text-left text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <FileText size={14} />
                    Billing
                  </button>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 border-t border-white/10 px-3 py-2.5 text-left text-sm text-red-300 transition-colors hover:bg-red-500/10 hover:text-red-200"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 md:px-8 md:py-6">
          <div className={`mx-auto ${messages.length ? 'max-w-3xl space-y-6' : 'flex min-h-[calc(100dvh-220px)] max-w-3xl items-center justify-center'}`}>
            {!messages.length && !isTyping && (
              <div className="w-full max-w-2xl text-center">
                <h2 className="text-3xl text-white sm:text-4xl sm:whitespace-nowrap">
                  <span className="font-sans font-medium not-italic">Your</span>{' '}
                  <span className="font-serif italic">context-ready</span>{' '}
                  <span className="font-sans font-medium not-italic">assistant</span>
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-[15px]">
                  Ask, attach files, and keep founder context in one place.
                </p>
                <div className="mt-8 max-w-2xl mx-auto">
                  <ChatInput
                    placeholder="Ask about your company, docs, people, or next task"
                    onSend={handleSend}
                    variant="chat"
                  />
                </div>
              </div>
            )}
            {messages.length > 0 && (
              <>
                {messages.map((msg, idx) => (
                  <div key={msg.id} className="animate-msgIn" style={{ animationDelay: `${Math.min(idx * 30, 200)}ms` }}>
                    {msg.role === 'assistant' ? (
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <ManusLogo size={18} color="white" />
                            <span className="text-white font-semibold text-sm">manus</span>
                          </div>
                          <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap pl-7">
                            {msg.content}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-end">
                        <div className="bg-[#3a3a3e] text-white text-sm px-4 py-2.5 rounded-2xl rounded-br-md max-w-md shadow-sm">
                          {msg.content}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>
        </div>

        {messages.length > 0 && (
          <div className="z-20 flex-shrink-0 border-t border-[#2a2a2e] bg-[#1e1e22]/95 px-4 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] pt-3 backdrop-blur md:px-8 md:pb-4">
            <div className="max-w-3xl mx-auto">
              <ChatInput
                placeholder="Send message to Manus"
                onSend={handleSend}
                variant="chat"
              />
            </div>
          </div>
        )}

      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-sm">
          <div
            id="upgrade-modal"
            className="w-full max-w-2xl overflow-hidden rounded-md border border-[#34343a] bg-[#202025] shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-start justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Upgrade</div>
                <h3 className="mt-1 text-lg font-semibold text-white">Choose a plan</h3>
                <p className="mt-1 text-sm text-gray-500">Unlock more credits, memory, and connected context.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowUpgradeModal(false)}
                className="rounded-md p-2 text-gray-500 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5">
              <div className="mb-4 text-sm leading-6 text-gray-500">
                Pick the tier that matches how much context, speed, and team control you need.
              </div>
              <div className="grid gap-0 border-y border-white/10 md:grid-cols-3">
                {upgradePlans.map((plan, index) => (
                  <div
                    key={plan.name}
                    className={`px-4 py-5 ${index > 0 ? 'border-t border-white/10 md:border-t-0 md:border-l' : ''} ${plan.name === 'Pro' ? 'bg-white/[0.03]' : 'bg-transparent'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-white">{plan.name}</div>
                      {plan.name === 'Free' && (
                        <span className="rounded-sm bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-gray-300">
                          Free
                        </span>
                      )}
                      {plan.name === 'Pro' && (
                        <span className="rounded-sm bg-emerald-400/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-3 text-3xl font-semibold text-white">{plan.price}</div>
                    <div className="mt-1 text-sm leading-6 text-gray-500">{plan.detail}</div>
                    <div className="mt-4 space-y-2">
                      {plan.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-gray-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (plan.name === 'Pro') {
                          navigate('/pricing');
                        }
                      }}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${plan.name === 'Pro' ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#2a2a2e] text-gray-300 hover:bg-[#34343a]'}`}
                    >
                      {plan.cta}
                      {plan.name === 'Pro' && <ArrowUpRight size={14} />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatPage;
