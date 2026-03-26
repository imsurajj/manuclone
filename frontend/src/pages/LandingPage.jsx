import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ManusLogo, { ManusWordmark } from '../components/ManusLogo';
import { footerLinks } from '../data/mock';
import { ArrowRight, Globe, ChevronDown, Laptop, Plus, ArrowUp } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');

  const quickActions = [
    { label: 'Create slides', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 6V4.264C7 3.38 7.716 2.664 8.6 2.664H15.4C16.283 2.664 17 3.38 17 4.264V6" />
        <path d="M5 10V8C5 6.895 5.896 6 7 6H17C18.105 6 19 6.895 19 8V10" />
        <rect x="3" y="10" width="18" height="12" rx="2" ry="2" />
      </svg>
    )},
    { label: 'Build website', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1.5" y="1.5" width="15" height="15" rx="2" />
        <line x1="2" y1="5" x2="16" y2="5" />
        <polyline points="7 9 5.5 10.5 7 12" />
        <polyline points="11 9 12.5 10.5 11 12" />
      </svg>
    )},
    { label: 'Develop desktop apps', icon: <Laptop size={18} /> },
    { label: 'Design', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="18" height="18">
        <path d="M13.348 1.275c.501 0 .983.2 1.337.554.354.354.553.836.553 1.337 0 .5-.2.982-.553 1.337L7.334 11.852l-.895-.991 7.302-7.302a.86.86 0 000-1.213.86.86 0 00-1.213 0L5.693 10.033l-.893-.992 7.211-7.212c.354-.354.836-.554 1.337-.554z" />
        <path d="M12.26 11.033l.422 1.138 1.138.422-1.138.421-.422 1.138-.421-1.138-1.138-.421 1.138-.422.421-1.138z" strokeWidth=".83" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <path d="M4.195 1.275l.626 1.691 1.691.626-1.691.626-.626 1.691-.626-1.691L1.878 3.592l1.691-.626.626-1.691z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )},
    { label: 'More', icon: null }
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F3_0%,#EDEDED_100%)] flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 w-full bg-[#F3F3F3]/80 backdrop-blur-md">
        {/* Desktop Nav */}
        <div className="hidden md:flex max-w-[1080px] mx-auto w-full items-center justify-between py-3 px-6">
          <a href="/" className="flex items-center gap-0.5">
            <ManusLogo size={32} color="#1a1a1a" />
            <ManusWordmark height={32} color="#1a1a1a" />
          </a>
          <div className="flex items-center gap-8">
            <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Features</a>
            <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Resources</a>
            <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Events</a>
            <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Business</a>
            <a href="#" className="text-sm text-[#1a1a1a] hover:opacity-70 transition-opacity">Pricing</a>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/login')}
              className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium bg-[#1a1a1a] text-white hover:opacity-90 transition-opacity"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/login')}
              className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium border border-[#d0d0d0] text-[#1a1a1a] bg-transparent hover:bg-black/5 transition-colors"
            >
              Sign up
            </button>
          </div>
        </div>
        {/* Mobile Nav */}
        <div className="flex md:hidden max-w-[1080px] mx-auto w-full items-center justify-between py-3 px-6">
          <a href="/" className="flex items-center gap-0.5">
            <ManusLogo size={28} color="#1a1a1a" />
            <ManusWordmark height={28} color="#1a1a1a" />
          </a>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/login')}
              className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium bg-[#1a1a1a] text-white hover:opacity-90 transition-opacity"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate('/login')}
              className="h-8 min-w-[64px] px-2 rounded-lg text-sm font-medium border border-[#d0d0d0] text-[#1a1a1a] bg-transparent hover:bg-black/5 transition-colors"
            >
              Sign up
            </button>
          </div>
        </div>
      </nav>

      {/* Meta Banner */}
      <div className="w-full bg-white/40 flex items-center justify-center px-6 py-3">
        <a href="#" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
          <p className="text-sm font-medium text-[#1a1a1a] text-center">
            Manus is now part of Meta — bringing AI to businesses worldwide
          </p>
          <ArrowRight size={16} className="text-[#999] flex-shrink-0" />
        </a>
      </div>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center px-4 sm:px-6">
        <div className="w-full max-w-[768px] mt-[18vh]">
          <div className="relative w-full flex flex-col items-center gap-10">
            <h1 className="text-[#1a1a1a] text-center font-serif text-3xl sm:text-4xl mb-8 animate-fadeIn">
              What can I do for you?
            </h1>
          </div>

          {/* Chat Input */}
          <div className="flex flex-col gap-1 w-full">
            <div className="flex flex-col gap-3 rounded-[22px] bg-white py-3 shadow-[0px_12px_32px_0px_rgba(0,0,0,0.02)] border border-black/8">
              <div className="overflow-auto px-4 min-h-[46px] w-full">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Assign a task or ask anything"
                  rows={1}
                  className="w-full bg-transparent text-[#1a1a1a] placeholder-[#999] resize-none outline-none text-[15px] leading-6"
                  style={{ minHeight: '24px' }}
                />
              </div>
              <div className="flex gap-2 px-3 items-center">
                <button className="rounded-full border border-[#e0e0e0] inline-flex items-center justify-center w-8 h-8 p-0 text-[#1a1a1a] hover:bg-[#f5f5f5] transition-colors">
                  <Plus size={18} />
                </button>
                <div className="flex gap-2 ml-auto">
                  <button
                    onClick={() => navigate('/login')}
                    className={`inline-flex items-center justify-center rounded-full p-0 w-8 h-8 min-w-0 transition-colors ${
                      inputValue.trim()
                        ? 'bg-[#1a1a1a] text-white hover:opacity-90'
                        : 'bg-[#e8e8e8] text-[#999] cursor-not-allowed'
                    }`}
                  >
                    <ArrowUp size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="w-full mt-5">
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

      {/* Footer - Dark Section */}
      <footer className="bg-[#1a1a1a] w-full mt-auto">
        <div className="max-w-[1080px] mx-auto py-24 px-6 space-y-12">
          <h2 className="text-white text-4xl italic font-serif leading-[44px]">
            Less structure,<br /> more intelligence.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-7 gap-6">
            {[
              { title: 'Product', links: footerLinks.product },
              { title: 'Resources', links: footerLinks.resources },
              { title: 'Community', links: footerLinks.community },
              { title: 'Compare', links: footerLinks.compare },
              { title: 'Download', links: footerLinks.download },
              { title: 'Business', links: footerLinks.business },
              { title: 'Company', links: footerLinks.company }
            ].map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="text-white text-sm font-medium">{section.title}</h3>
                {section.links.map((link, lidx) => (
                  <a key={lidx} href={link.href} className="block text-white/50 text-sm hover:underline">
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {/* Social + Language */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {/* LinkedIn */}
                <a href="#" className="cursor-pointer text-white/70 hover:text-white transition-colors">
                  <svg width="28" height="28" viewBox="0 0 28 29" fill="none"><path d="M9.248 11.636v10.409H5.782V11.636h3.466zm.22-3.215c.007.512-.169.939-.53 1.282-.361.343-.836.515-1.424.515h-.021c-.574 0-1.036-.172-1.386-.515-.35-.343-.525-.77-.525-1.282 0-.518.18-.947.541-1.287.361-.34.832-.51 1.413-.51.581 0 1.047.17 1.397.51.35.339.529.769.536 1.287zM21.716 16.078v5.966h-3.456v-5.567c0-.735-.142-1.311-.425-1.728-.284-.417-.727-.625-1.329-.625-.441 0-.81.121-1.108.362a2.292 2.292 0 00-.667.898c-.077.21-.116.494-.116.85v5.809h-3.455c.014-2.794.021-5.06.021-6.796s-.003-2.773-.01-3.11l-.011-.503h3.456v1.512h-.021c.14-.224.284-.417.431-.586.147-.168.345-.35.594-.546.248-.196.553-.349.913-.457.361-.109.762-.163 1.203-.163 1.198 0 2.16.397 2.889 1.192.728.795 1.092 1.959 1.092 3.493z" fill="currentColor" /></svg>
                </a>
                {/* X */}
                <a href="#" className="cursor-pointer text-white/70 hover:text-white transition-colors">
                  <svg width="28" height="28" viewBox="0 0 29 29" fill="none"><path d="M19.536 7.5h2.537l-5.542 6.314 6.543 8.561h-5.141l-3.006-5.19-4.607 5.19H7.783l5.942-6.744L6.449 7.5h5.275l3.64 4.76L19.536 7.5zm-.901 13.354h1.402L10.956 8.921H9.42l9.214 11.933z" fill="currentColor" /></svg>
                </a>
                {/* YouTube */}
                <a href="#" className="cursor-pointer text-white/70 hover:text-white transition-colors">
                  <svg width="28" height="28" viewBox="0 0 28 29" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M21.868 10.023c.157.588.255 1.619.307 2.616.024.475.037.905.043 1.217.003.156.005.281.005.366v.127c0 .021 0 .054-.001.098 0 .035-.001.1-.005.256-.006.312-.018.742-.043 1.217-.052.997-.15 2.028-.307 2.616a1.28 1.28 0 01-.619.623c-.218.058-.747.129-1.548.188-.757.055-1.641.093-2.492.118a99.05 99.05 0 01-3.244.044h-.131a99.05 99.05 0 01-3.244-.044 62.24 62.24 0 01-2.493-.118c-.802-.059-1.33-.13-1.548-.188a1.28 1.28 0 01-.619-.623c-.157-.588-.256-1.619-.307-2.616a48.34 48.34 0 01-.043-1.217 20.79 20.79 0 01-.005-.366v-.127c0-.021 0-.054.001-.098 0-.035.001-.1.005-.256.006-.312.018-.742.043-1.217.052-.997.15-2.028.307-2.616a1.28 1.28 0 01.619-.623c.218-.058.747-.129 1.548-.188a62.24 62.24 0 012.493-.118 99.05 99.05 0 013.244-.044h.131a99.05 99.05 0 013.244.044c.851.025 1.735.063 2.492.118.802.059 1.33.13 1.548.188.297.08.538.32.619.623zM14 7.469s-6.129 0-7.658.411a2.157 2.157 0 00-1.533 1.738C4.199 11.151 4.199 14.35 4.199 14.35s0 3.199.41 4.732a2.157 2.157 0 001.533 1.738C7.671 21.23 14 21.23 14 21.23s6.129 0 7.657-.41a2.157 2.157 0 001.533-1.738c.41-1.533.41-4.732.41-4.732s0-3.199-.41-4.732a2.157 2.157 0 00-1.533-1.738C20.129 7.47 14 7.47 14 7.47z" fill="currentColor" /><path d="M11.995 17.25l5.123-2.904-5.123-2.904v5.808z" fill="currentColor" /></svg>
                </a>
              </div>
              <button className="flex items-center gap-1.5 h-9 px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 transition-colors">
                <Globe size={16} className="text-white" />
                <span className="text-sm text-white font-medium">English</span>
                <ChevronDown size={16} className="text-white" />
              </button>
            </div>
            <div className="h-px w-full border-t border-white/12" />
            <div className="flex items-center justify-between">
              {/* Meta logo */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 7" fill="none" height="14">
                <path d="M0.638 5.836V2.909H0V2.442h.638V2.014c0-.402.103-.71.306-.92.206-.21.489-.316.851-.316.215 0 .402.023.563.073v.481a1.46 1.46 0 00-.257-.051 1.5 1.5 0 00-.231-.014c-.463 0-.694.236-.694.71v.465h1.157v.467H1.178v2.928H.638z" fill="#fff"/>
                <path d="M3.094 5.836V2.442h.54v.591c.107-.213.243-.379.409-.493a.97.97 0 01.577-.173c.1 0 .201.01.301.03v.54a.8.8 0 00-.168-.017.823.823 0 00-.175-.007.741.741 0 00-.603.227 1.32 1.32 0 00-.302.605v2.091h-.54z" fill="#fff"/>
                <path d="M7.022 5.911a1.46 1.46 0 01-.881-.229 1.55 1.55 0 01-.575-.629 2.07 2.07 0 01-.203-.843c0-.343.068-.652.203-.918.134-.266.332-.484.58-.636a1.46 1.46 0 01.881-.229h.068c.339 0 .633.077.881.229.248.152.446.37.575.636.135.266.203.572.203.918 0 .346-.068.649-.203.914a1.55 1.55 0 01-.575.629 1.46 1.46 0 01-.881.229h-.068zm.002-.497h.061c.339 0 .607-.117.806-.348.198-.232.297-.54.297-.925 0-.386-.099-.696-.297-.927-.199-.232-.467-.346-.806-.346h-.061c-.339 0-.607.115-.806.346-.198.231-.297.54-.297.927 0 .387.099.693.297.925.199.231.467.348.806.348z" fill="#fff"/>
                <path d="M9.53 5.836V2.442h.54v.631c.123-.217.28-.39.471-.516.192-.126.414-.19.665-.19h.068c.565 0 .928.271 1.089.813a1.47 1.47 0 01.507-.594c.208-.145.449-.22.719-.22h.068c.383 0 .673.13.876.384.2.257.301.621.301 1.098v1.988h-.54V3.928c0-.706-.259-1.058-.775-1.058h-.061c-.243 0-.453.082-.629.243a1.19 1.19 0 00-.383.615v2.11h-.54V3.928c0-.706-.257-1.058-.771-1.058h-.066c-.243 0-.453.082-.626.243a1.19 1.19 0 00-.381.615v2.11H9.53z" fill="#fff"/>
                <path d="M31.051.224h1.317l2.238 4.049 2.238-4.049h1.288v6.654h-1.075V1.778l-1.963 3.53h-1.007l-1.963-3.53v5.1h-1.075V.224z" fill="#fff"/>
                <path d="M41.597 6.998c-.498 0-.935-.11-1.311-.33a2.24 2.24 0 01-.881-1.085 3.43 3.43 0 01-.316-1.172c0-.505.103-.963.309-1.355.205-.392.49-.701.857-.923a2.2 2.2 0 011.063-.332c.474 0 .878.112 1.22.335.34.224.602.535.787.939.184.404.275.876.275 1.416v.295H40.155c.068.407.231.724.493.958.262.234.591.35.991.35.32 0 .596-.047.827-.143.231-.096.449-.238.652-.432l.57.699c-.568.521-1.262.781-2.087.781h-.004zm.779-3.947c-.224-.229-.519-.346-.883-.346-.365 0-.652.117-.891.353a1.48 1.48 0 00-.453.946h2.615c-.033-.407-.159-.724-.385-.953h-.003z" fill="#fff"/>
                <path d="M45.102 2.801h-.988V1.923h.988V.47h1.035v1.453h1.502v.878h-1.502v2.229c0 .371.063.636.189.794.126.159.344.239.652.239.114 0 .231-.005.346-.017a2.1 2.1 0 00.313-.043v.869a1.66 1.66 0 01-.398.086 3.1 3.1 0 01-.463.033c-1.119 0-1.678-.612-1.678-1.834V2.804l.002-.003z" fill="#fff"/>
                <path d="M53.037 6.878h-1.016V6.185a1.84 1.84 0 01-.69.6 1.9 1.9 0 01-.95.213c-.437 0-.825-.112-1.161-.334a2.24 2.24 0 01-.797-1.024 3.52 3.52 0 01-.29-1.343c0-.505.099-.956.295-1.346.196-.39.467-.696.815-.918a2.16 2.16 0 011.012-.332c.339 0 .643.066.914.197.266.129.495.32.67.558v-.638h1.016v4.958h-.018zm-1.035-3.222a1.55 1.55 0 00-.526-.668 1.42 1.42 0 00-.829-.245c-.444 0-.797.15-1.061.447-.264.297-.395.701-.395 1.208s.126.914.381 1.213c.255.299.598.448 1.033.448.32 0 .605-.082.855-.248.245-.159.434-.393.542-.666V3.654v.002z" fill="#fff"/>
                <path d="M25.859 0c-.864 0-1.54.65-2.15 1.477C22.869.407 22.168 0 21.327 0c-1.713 0-3.026 2.231-3.026 4.591 0 1.477.715 2.409 1.911 2.409.862 0 1.481-.407 2.582-2.332l.456-.811c.11.177.227.371.351.577l.516.869c1.007 1.685 1.568 2.255 2.582 2.255 1.166 0 1.816-.944 1.816-2.453C28.834 2.075 27.49 0 25.859 0zm-3.904 4.147c-.893 1.4-1.201 1.713-1.698 1.713s-.815-.449-.815-1.25c0-1.713.855-3.465 1.874-3.465.551 0 1.012.318 1.72 1.33-.671 1.028-1.077 1.672-1.077 1.672h-.004zm3.372-.178l-.617-1.03a9.91 9.91 0 00-.481-.75C24.784 1.33 25.245.902 25.789.902c1.135 0 2.042 1.67 2.042 3.722 0 .783-.257 1.236-.788 1.236s-.745-.336-1.71-1.896l.004.005z" fill="#fff"/>
              </svg>
              <div className="text-white/50 text-sm">&copy; 2026 Meta</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
