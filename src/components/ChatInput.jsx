import React, { useState, useRef } from 'react';
import {
  Smile,
  Mic,
  ArrowUp,
  Paperclip,
  FileText
} from 'lucide-react';

const themeStyles = {
  dark: {
    shell: 'bg-[#2a2a2e] border border-[#3a3a3e] focus-within:border-[#4a4a4e]',
    elevated: 'shadow-lg shadow-black/20',
    text: 'text-white placeholder-gray-500',
    chip: 'border border-[#45454a] bg-[#232327] text-gray-300',
    chipIcon: 'text-gray-400',
    chipRemove: 'text-gray-500 hover:text-white',
    iconButton: 'text-gray-500 hover:text-white hover:bg-[#3a3a3e]',
    sendActive: 'bg-white text-black hover:bg-gray-200 hover:scale-105',
    sendInactive: 'bg-[#444] text-gray-300',
    tooltip: 'border border-[#3a3a3e] bg-[#232327] text-gray-200',
  },
  light: {
    shell: 'bg-white border border-black/8 focus-within:border-black/15',
    elevated: 'shadow-[0px_12px_32px_0px_rgba(0,0,0,0.02)]',
    text: 'text-[#1a1a1a] placeholder-[#999]',
    chip: 'border border-[#e5e5e5] bg-[#f7f7f7] text-[#444]',
    chipIcon: 'text-[#777]',
    chipRemove: 'text-[#888] hover:text-[#1a1a1a]',
    iconButton: 'text-[#777] hover:text-[#1a1a1a] hover:bg-[#f3f3f3]',
    sendActive: 'bg-[#1a1a1a] text-white hover:opacity-90 hover:scale-105',
    sendInactive: 'bg-[#e8e8e8] text-[#999]',
    tooltip: 'border border-black/8 bg-white text-[#1a1a1a]',
  }
};

const ChatInput = ({
  placeholder = 'Assign a task or ask anything',
  onSend,
  variant = 'default',
  showToolbar = true,
  theme = 'dark',
  children
}) => {
  const [message, setMessage] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleSend = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage || selectedFiles.length) {
      onSend?.(trimmedMessage);
      setMessage('');
      setSelectedFiles([]);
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

  const triggerUpload = () => {
    if (!fileInputRef.current) return;
    fileInputRef.current.accept = '';
    fileInputRef.current.click();
  };

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setSelectedFiles((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const removeFile = (targetKey) => {
    setSelectedFiles((prev) =>
      prev.filter((file, index) => `${file.name}-${index}` !== targetKey)
    );
  };

  const isSmall = variant === 'chat';
  const styles = themeStyles[theme] || themeStyles.dark;
  const tooltipBase = `pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg px-2 py-1 text-[10px] opacity-0 shadow-lg transition-all duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100 ${styles.tooltip}`;

  return (
    <div
      className={`${styles.shell} rounded-2xl transition-all duration-200 ${
        isSmall ? '' : styles.elevated
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFilesSelected}
      />

      <div className={`${isSmall ? 'px-4 pt-4 pb-1.5' : 'px-4 pt-3.5 pb-1.5'}`}>
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={isSmall ? 1 : 2}
          className={`w-full bg-transparent resize-none outline-none ${
            styles.text
          } ${isSmall ? 'text-[13px] leading-5 placeholder:text-[13px]' : 'text-[15px] leading-6 placeholder:text-[15px]'}`}
          style={{ minHeight: isSmall ? '34px' : '40px' }}
        />
      </div>

      {selectedFiles.length > 0 && (
        <div className="flex flex-wrap gap-2 px-4 pb-2">
          {selectedFiles.map((file, index) => {
            const fileKey = `${file.name}-${index}`;
            return (
              <div
                key={fileKey}
                className={`flex items-center gap-2 rounded-full px-3 py-1 text-[11px] ${styles.chip}`}
              >
                <FileText size={12} className={styles.chipIcon} />
                <span className="max-w-[120px] truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(fileKey)}
                  className={`transition-colors ${styles.chipRemove}`}
                >
                  x
                </button>
              </div>
            );
          })}
        </div>
      )}

      {showToolbar && (
        <div className={`flex flex-wrap items-center justify-between gap-2 ${isSmall ? 'px-3 pb-3' : 'px-3 pb-3'}`}>
          <div className="flex items-center gap-1">
            <div className="group relative">
              <button
                type="button"
                onClick={triggerUpload}
                className={`rounded-lg p-1.5 transition-all duration-200 ${styles.iconButton}`}
                aria-label="Upload files"
              >
                <Paperclip size={18} />
              </button>
              <span className={tooltipBase}>Upload files</span>
            </div>
          </div>

          <div className="flex items-center gap-0.5">
            <div className="group relative">
              <button className={`rounded-lg p-1.5 transition-all duration-200 ${styles.iconButton}`}>
                <Smile size={18} />
              </button>
              <span className={tooltipBase}>Emoji</span>
            </div>
            <div className="group relative">
              <button className={`rounded-lg p-1.5 transition-all duration-200 ${styles.iconButton}`}>
                <Mic size={18} />
              </button>
              <span className={tooltipBase}>Voice</span>
            </div>
            <div className="group relative">
              <button
                onClick={handleSend}
                className={`rounded-full p-1.5 transition-all duration-200 ${
                  message.trim() || selectedFiles.length ? styles.sendActive : styles.sendInactive
                }`}
              >
                <ArrowUp size={18} />
              </button>
              <span className={tooltipBase}>Send</span>
            </div>
          </div>
        </div>
      )}

      {children}
    </div>
  );
};

export default ChatInput;
