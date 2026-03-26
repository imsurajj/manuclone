import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Sparkles, Zap, Brain, Cpu } from 'lucide-react';

const models = [
  {
    category: 'Recommended',
    items: [
      { id: 'manus-1.6-lite', name: 'Manus 1.6 Lite', desc: 'Fast & efficient', icon: Zap, badge: 'Default' },
      { id: 'manus-1.6', name: 'Manus 1.6', desc: 'Balanced performance', icon: Sparkles, badge: null },
    ]
  },
  {
    category: 'Advanced',
    items: [
      { id: 'manus-1.6-pro', name: 'Manus 1.6 Pro', desc: 'Complex reasoning', icon: Brain, badge: 'Pro' },
      { id: 'manus-2.0-preview', name: 'Manus 2.0 Preview', desc: 'Next generation', icon: Cpu, badge: 'New' },
    ]
  },
  {
    category: 'Specialized',
    items: [
      { id: 'manus-code', name: 'Manus Code', desc: 'Optimized for coding', icon: Cpu, badge: null },
      { id: 'manus-research', name: 'Manus Research', desc: 'Deep analysis', icon: Brain, badge: null },
    ]
  }
];

const ModelSelector = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(models[0].items[0]);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 bg-[#2a2a2e] border border-[#3a3a3e] hover:border-[#4a4a4e] hover:bg-[#333] rounded-full px-3 py-1.5 transition-all duration-200"
      >
        <span className="text-white text-sm font-medium">{selected.name}</span>
        <ChevronDown size={14} className={`text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 w-72 bg-[#2a2a2e] border border-[#3a3a3e] rounded-xl shadow-2xl z-50 overflow-hidden animate-slideDown">
          <div className="p-2 max-h-[400px] overflow-y-auto">
            {models.map((group, gIdx) => (
              <div key={gIdx} className={gIdx > 0 ? 'mt-2 pt-2 border-t border-[#3a3a3e]' : ''}>
                <div className="px-2 py-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">{group.category}</span>
                </div>
                {group.items.map((model, mIdx) => {
                  const Icon = model.icon;
                  const isSelected = selected.id === model.id;
                  return (
                    <button
                      key={model.id}
                      onClick={() => { setSelected(model); setOpen(false); }}
                      className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-all duration-200 ${
                        isSelected ? 'bg-[#333]' : 'hover:bg-[#333]/60'
                      }`}
                      style={{
                        animation: `msgIn 0.2s ease-out forwards`,
                        animationDelay: `${mIdx * 40}ms`,
                        opacity: 0,
                      }}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-white/10' : 'bg-[#333]'
                      }`}>
                        <Icon size={14} className={isSelected ? 'text-white' : 'text-gray-400'} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm ${isSelected ? 'text-white font-medium' : 'text-gray-300'}`}>
                            {model.name}
                          </span>
                          {model.badge && (
                            <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
                              model.badge === 'Pro' ? 'bg-purple-500/20 text-purple-300' :
                              model.badge === 'New' ? 'bg-emerald-500/20 text-emerald-300' :
                              'bg-blue-500/15 text-blue-300'
                            }`}>
                              {model.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-gray-500">{model.desc}</span>
                      </div>
                      {isSelected && <Check size={14} className="text-white flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelSelector;
