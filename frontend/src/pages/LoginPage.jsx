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
      className="min-h-screen bg-[#141416] relative overflow-hidden"
      onMouseMove={(e) => {
        setHoveredDot({ x: e.clientX, y: e.clientY });
      }}
      onMouseLeave={() => setHoveredDot(null)}
    >
      {/* Dotted background pattern with hover pulse effect */}
      <div className="absolute inset-0 dot-grid-bg" />
      
      {/* Hover glow effect on dots */}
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

      {/* Top left logo */}
      <div className="relative z-10 px-6 py-5">
        <div className="flex items-center gap-0.5">
          <ManusLogo size={28} color="white" />
          <ManusWordmark height={28} color="white" />
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-4 pb-20">
        {/* Large logo */}
        <ManusLogo size={80} color="white" className="mb-8" />

        {/* Heading */}
        <h1 className="text-white text-3xl md:text-4xl font-serif italic mb-2 text-center">
          Sign in or sign up
        </h1>
        <p className="text-gray-500 text-base mb-10 text-center">
          Start creating with Manus
        </p>

        {/* Google Button Only */}
        <div className="w-full max-w-md space-y-3">
          <button
            onClick={handleContinue}
            className="w-full flex items-center px-5 py-3.5 bg-[#2a2a2e] hover:bg-[#333338] rounded-xl transition-colors relative group"
          >
            <span className="flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            </span>
            <span className="flex-1 text-white text-sm font-medium text-center">
              Continue with Google
            </span>
            <span className="absolute right-4 text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">
              Last used
            </span>
          </button>
        </div>

        {/* Divider */}
        <div className="w-full max-w-md flex items-center gap-4 my-6">
          <div className="flex-1 border-t border-dashed border-gray-700" />
          <span className="text-gray-500 text-sm">Or</span>
          <div className="flex-1 border-t border-dashed border-gray-700" />
        </div>

        {/* Email input */}
        <div className="w-full max-w-md">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full px-5 py-3.5 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl text-white placeholder-gray-500 outline-none focus:border-gray-500 transition-colors text-sm"
          />
        </div>

        {/* Cloudflare verification */}
        <div className="w-full max-w-md mt-4">
          <div className="flex items-center gap-3 px-5 py-3.5 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl">
            <div className="w-5 h-5 border-2 border-gray-500 rounded" />
            <span className="text-gray-400 text-sm flex-1">Verify you are human</span>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 font-bold tracking-wider">CLOUDFLARE</span>
              <span className="text-[9px] text-gray-600">Privacy &bull; Help</span>
            </div>
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={handleContinue}
          className="w-full max-w-md mt-4 py-3.5 bg-[#555] hover:bg-[#666] text-white rounded-xl font-medium transition-colors text-sm"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
