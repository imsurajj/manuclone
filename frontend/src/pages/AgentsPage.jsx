import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';
import { mockAgentMessages } from '../data/mock';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';
import {
  FileText,
  LayoutGrid,
  Share2,
  ArrowDown
} from 'lucide-react';

const TypingIndicator = () => (
  <div className="flex items-start gap-3">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-2">
        <ManusLogo size={18} color="white" />
        <span className="text-white font-semibold text-sm">manus</span>
      </div>
      <div className="pl-7 flex items-center gap-1">
        <div className="typing-dot" style={{ animationDelay: '0ms' }} />
        <div className="typing-dot" style={{ animationDelay: '150ms' }} />
        <div className="typing-dot" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  </div>
);

const AgentsPage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [messages, setMessages] = useState(mockAgentMessages);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const mockResponses = [
    "I'm working on that for you. Let me look into it!",
    "Great question! Let me research that and get back to you with a detailed answer.",
    "I understand what you need. Let me break this down step by step.",
    "I've found some interesting information about that. Here's what I discovered...",
    "That's a great idea! Let me help you get started with that.",
    "I'm on it! Give me just a moment to put together a comprehensive response.",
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

    // Simulate typing delay then response
    const typingDelay = 1000 + Math.random() * 2000;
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 md:px-6 py-2.5 border-b border-[#2a2a2e] flex-shrink-0">
          <div className="flex items-center gap-2 pl-10 lg:pl-0">
            <span className="text-white text-sm font-medium">Agents</span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-colors">
              <FileText size={16} />
            </button>
            <button className="p-2 rounded-lg hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-colors">
              <LayoutGrid size={16} />
            </button>
            <button className="p-2 rounded-lg hover:bg-[#2a2a2e] text-gray-400 hover:text-white transition-colors">
              <Share2 size={16} />
            </button>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className="animate-msgIn">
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
                    <div className="relative">
                      <div className="bg-[#3a3a3e] text-white text-sm px-4 py-2.5 rounded-2xl rounded-br-md max-w-md">
                        {msg.content}
                      </div>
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
