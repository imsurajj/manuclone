import React, { useState, useRef } from 'react';
import {
  Plus,
  Code,
  Monitor,
  Smile,
  Mic,
  ArrowUp
} from 'lucide-react';

const ChatInput = ({
  placeholder = 'Assign a task or ask anything',
  onSend,
  variant = 'default',
  showToolbar = true
}) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleSend = () => {
    if (message.trim()) {
      onSend?.(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setMessage(e.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = Math.min(el.scrollHeight, 200) + 'px';
    }
  };

  const isSmall = variant === 'chat';

  return (
    <div
      className={`bg-[#2a2a2e] border border-[#3a3a3e] rounded-2xl transition-all duration-200 focus-within:border-[#4a4a4e] ${
        isSmall ? '' : 'shadow-lg shadow-black/20'
      }`}
    >
      <div className={`${isSmall ? 'px-4 pt-3 pb-1' : 'px-5 pt-4 pb-2'}`}>
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={isSmall ? 1 : 2}
          className={`w-full bg-transparent text-white placeholder-gray-500 resize-none outline-none ${
            isSmall ? 'text-sm' : 'text-[15px]'
          }`}
          style={{ minHeight: isSmall ? '24px' : '48px' }}
        />
      </div>
      {showToolbar && (
        <div className={`flex items-center justify-between ${isSmall ? 'px-3 pb-2.5' : 'px-4 pb-3'}`}>
          <div className="flex items-center gap-0.5">
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-all duration-200">
              <Plus size={18} />
            </button>
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-all duration-200">
              <Code size={18} />
            </button>
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-all duration-200">
              <Monitor size={18} />
            </button>
          </div>
          <div className="flex items-center gap-0.5">
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-all duration-200">
              <Smile size={18} />
            </button>
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[#3a3a3e] transition-all duration-200">
              <Mic size={18} />
            </button>
            <button
              onClick={handleSend}
              className={`p-1.5 rounded-full transition-all duration-200 ${
                message.trim()
                  ? 'bg-white text-black hover:bg-gray-200 hover:scale-105'
                  : 'bg-[#444] text-gray-300'
              }`}
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatInput;
