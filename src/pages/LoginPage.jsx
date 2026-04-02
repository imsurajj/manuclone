import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [hoveredDot, setHoveredDot] = useState(null);

  const handleContinue = () => {
    navigate('/app');
  };

  return (
    <div
      className="h-screen bg-[#141416] relative overflow-hidden"
      onMouseMove={(e) => {
        setHoveredDot({ x: e.clientX, y: e.clientY });
      }}
      onMouseLeave={() => setHoveredDot(null)}
    >
      <div className="absolute inset-0 dot-grid-bg" />

      {hoveredDot && (
        <div
          className="absolute pointer-events-none z-[1] dot-hover-glow"
          style={{
            left: hoveredDot.x - 120,
            top: hoveredDot.y - 120,
            width: 240,
            height: 240,
          }}
        />
      )}

      <div className="relative z-10 px-5 py-4">
        <div className="flex items-center gap-0.5">
          <ManusLogo size={24} color="white" />
          <ManusWordmark height={24} color="white" />
        </div>
      </div>

      <div className="relative z-10 flex h-[calc(100vh-56px)] items-center justify-center px-4 pb-4">
        <div className="w-full max-w-[420px] rounded-[28px] border border-[#2c2c31] bg-[#1a1a1d]/92 px-5 py-6 shadow-[0px_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-6 sm:py-7">
          <div className="flex flex-col items-center text-center">
            <ManusLogo size={62} color="white" className="mb-5" />
            <h1 className="text-white text-[28px] sm:text-[32px] leading-tight font-serif italic mb-2">
              Sign in or sign up
            </h1>
            <p className="text-gray-500 text-sm sm:text-[15px] mb-7">
              Start creating with Manus
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleContinue}
              className="w-full flex items-center px-4 py-3 bg-[#242428] hover:bg-[#2c2c31] rounded-2xl transition-colors relative"
            >
              <span className="flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </span>
              <span className="flex-1 text-white text-[13px] sm:text-sm font-medium text-center">
                Continue with Google
              </span>
              <span className="absolute right-3 text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">
                Last used
              </span>
            </button>

            <div className="flex items-center gap-4 py-1">
              <div className="flex-1 border-t border-dashed border-gray-700" />
              <span className="text-gray-500 text-xs">Or</span>
              <div className="flex-1 border-t border-dashed border-gray-700" />
            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 bg-[#242428] border border-[#34343a] rounded-2xl text-white placeholder-gray-500 outline-none focus:border-gray-500 transition-colors text-[13px] sm:text-sm"
            />

            <div className="flex items-center gap-3 px-4 py-3 bg-[#242428] border border-[#34343a] rounded-2xl">
              <div className="w-[18px] h-[18px] border-2 border-gray-500 rounded" />
              <span className="text-gray-400 text-[13px] flex-1">Verify you are human</span>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-gray-500 font-bold tracking-wider">CLOUDFLARE</span>
                <span className="text-[9px] text-gray-600">Privacy | Help</span>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full py-3 bg-[#555] hover:bg-[#666] text-white rounded-2xl font-medium transition-colors text-[13px] sm:text-sm"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
