import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import ModelSelector from '../components/ModelSelector';
import { mockAgentMessages } from '../data/mock';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';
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
  const routeLocation = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [messages, setMessages] = useState(mockAgentMessages);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const initialHandled = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle initial message from Dashboard
  useEffect(() => {
    if (routeLocation.state?.initialMessage && !initialHandled.current) {
      initialHandled.current = true;
      const timer = setTimeout(() => {
        handleSend(routeLocation.state.initialMessage);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [routeLocation.state]);

  const mockResponses = [
    "I'm working on that for you. Let me look into it!",
    "Great question! Let me research that and get back to you with a detailed answer.",
    "I understand what you need. Let me break this down step by step for you.",
    "I've found some interesting information about that. Here's what I discovered...",
    "That's a great idea! Let me help you get started with that right away.",
    "I'm on it! Give me just a moment to put together a comprehensive response for you.",
    "Sure thing! I'll analyze this and provide you with actionable insights.",
    "Let me dive deep into this topic. I'll have a thorough answer for you shortly.",
  ];

  const handleSend = (msg) => {
    const newMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMsg]);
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
      setMessages(prev => [...prev, botMsg]);
    }, typingDelay);
  };

  return (
    <div className="flex h-screen bg-[#1e1e22] overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 md:px-6 py-2.5 border-b border-[#2a2a2e] flex-shrink-0">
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

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
          <div className="max-w-3xl mx-auto space-y-6">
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

        {/* Chat Input */}
        <div className="px-4 md:px-8 pb-4">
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
