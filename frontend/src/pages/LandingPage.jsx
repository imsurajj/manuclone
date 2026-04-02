import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Laptop } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ChatInput from '../components/ChatInput';

const LandingPage = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      label: 'Create slides', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 6V4.264C7 3.38 7.716 2.664 8.6 2.664H15.4C16.283 2.664 17 3.38 17 4.264V6" />
          <path d="M5 10V8C5 6.895 5.896 6 7 6H17C18.105 6 19 6.895 19 8V10" />
          <rect x="3" y="10" width="18" height="12" rx="2" ry="2" />
        </svg>
      )
    },
    {
      label: 'Build website', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1.5" y="1.5" width="15" height="15" rx="2" />
          <line x1="2" y1="5" x2="16" y2="5" />
          <polyline points="7 9 5.5 10.5 7 12" />
          <polyline points="11 9 12.5 10.5 11 12" />
        </svg>
      )
    },
    { label: 'Develop desktop apps', icon: <Laptop size={18} /> },
    {
      label: 'Design', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="18" height="18">
          <path d="M13.348 1.275c.501 0 .983.2 1.337.554.354.354.553.836.553 1.337 0 .5-.2.982-.553 1.337L7.334 11.852l-.895-.991 7.302-7.302a.86.86 0 000-1.213.86.86 0 00-1.213 0L5.693 10.033l-.893-.992 7.211-7.212c.354-.354.836-.554 1.337-.554z" />
          <path d="M12.26 11.033l.422 1.138 1.138.422-1.138.421-.422 1.138-.421-1.138-1.138-.421 1.138-.422.421-1.138z" strokeWidth=".83" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
          <path d="M4.195 1.275l.626 1.691 1.691.626-1.691.626-.626 1.691-.626-1.691L1.878 3.592l1.691-.626.626-1.691z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    { label: 'More', icon: null }
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F3_0%,#EDEDED_100%)] flex flex-col">
      <Navbar />

      <div className="w-full bg-white/40 flex items-center justify-center px-6 py-3">
        <a href="#" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
          <p className="text-sm font-medium text-[#1a1a1a] text-center">
            Manus is now part of Meta, bringing AI to businesses worldwide
          </p>
          <ArrowRight size={16} className="text-[#999] flex-shrink-0" />
        </a>
      </div>

      <div className="flex-1 flex flex-col items-center px-4 sm:px-6">
        <div className="w-full max-w-[768px] mt-[18vh]">
          <div className="relative w-full flex flex-col items-center gap-6">
            <h1 className="text-[#1a1a1a] text-center font-serif text-3xl sm:text-4xl mb-4 animate-fadeIn">
              What can I help you create?
            </h1>
          </div>

          <div className="flex flex-col gap-1 w-full">
            <ChatInput
              placeholder="Assign a task or ask anything"
              onSend={() => navigate('/login')}
              theme="light"
            />
          </div>

          <div className="w-full mt-8 mb-16">
            <div className="flex flex-wrap justify-center items-center gap-2">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate('/login')}
                  className="h-10 px-3.5 py-1.5 rounded-full border border-[#e0e0e0] flex justify-center items-center gap-2 hover:bg-white/60 transition-colors flex-shrink-0"
                >
                  {action.icon && (
                    <span className="text-[#999]">{action.icon}</span>
                  )}
                  <span className="text-[#1a1a1a] text-sm">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LandingPage;
