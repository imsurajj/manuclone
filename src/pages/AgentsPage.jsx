import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import { appendChatMessage, createChatSession, getChatMessages, markChatComplete } from '../lib/chat-store';
import ManusLogo from '../components/ManusLogo';
import {
  FileText,
  LayoutGrid,
  Share2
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

const AgentsPage = () => {
  const navigate = useNavigate();
  const routeLocation = useLocation();
  const chatId = routeLocation.state?.chatId;
  const isFreshChat = routeLocation.state?.freshChat;
  const freshChatKey = routeLocation.state?.freshChatKey;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [messages, setMessages] = useState(() => getChatMessages(chatId, []));
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const initialHandled = useRef(false);
  const greetedChatIdsRef = useRef(new Set());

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
  }, [chatId, isFreshChat, freshChatKey]);

  useEffect(() => {
    if (routeLocation.state?.initialMessage && !initialHandled.current && !chatId) {
      initialHandled.current = true;
      const timer = setTimeout(() => {
        handleSend(routeLocation.state.initialMessage);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [routeLocation.state, chatId]);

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
      navigate('/app/agents', { state: { chatId: newChatId } });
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
      />

      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        <header className="z-20 flex flex-shrink-0 items-center justify-between border-b border-[#2a2a2e] bg-[#1e1e22]/95 px-4 py-2.5 backdrop-blur md:px-6">
          <div className="flex items-center gap-2 pl-10 lg:pl-0">
            <span className="text-white text-sm font-medium">Agents</span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-all duration-200">
              <FileText size={16} />
            </button>
            <button className="p-2 rounded-lg hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-all duration-200">
              <LayoutGrid size={16} />
            </button>
            <button className="p-2 rounded-lg hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-all duration-200">
              <Share2 size={16} />
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 md:px-8 md:py-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {!messages.length && !isTyping && (
              <div className="pt-16 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#2f2f34] bg-[#232327] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-gray-500">
                  New chat
                </div>
                <h2 className="mt-5 text-3xl font-serif italic text-white">
                  Start a fresh conversation
                </h2>
                <p className="mt-3 text-sm text-gray-500">
                  Send a message to create a new chat.
                </p>
              </div>
            )}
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
          </div>
        </div>

        <div className="z-20 flex-shrink-0 border-t border-[#2a2a2e] bg-[#1e1e22]/95 px-4 pb-[calc(env(safe-area-inset-bottom,0px)+12px)] pt-3 backdrop-blur md:px-8 md:pb-4">
          <div className="max-w-3xl mx-auto">
            <ChatInput
              placeholder="Send message to Manus"
              onSend={handleSend}
              variant="chat"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentsPage;
