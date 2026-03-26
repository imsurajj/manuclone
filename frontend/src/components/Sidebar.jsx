import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { mockTasks } from '../data/mock';
import ManusLogo, { ManusWordmark } from './ManusLogo';
import {
  PenSquare,
  Settings,
  Search,
  BookOpen,
  Plus,
  FolderPlus,
  Sparkles,
  Globe,
  FileText,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Menu,
  X,
  ChevronDown,
  Zap
} from 'lucide-react';

const taskIcons = {
  sparkles: Sparkles,
  globe: Globe,
  file: FileText
};

const StaggeredItem = ({ children, index, isVisible, className = '' }) => (
  <div
    className={`transition-all duration-300 ease-out ${className}`}
    style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0) translateY(0)' : 'translateX(-8px) translateY(4px)',
      transitionDelay: isVisible ? `${index * 50}ms` : '0ms',
    }}
  >
    {children}
  </div>
);

const Sidebar = ({ collapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [tasksOpen, setTasksOpen] = useState(true);
  const [projectsVisible, setProjectsVisible] = useState(true);
  const [tasksVisible, setTasksVisible] = useState(true);

  useEffect(() => {
    if (projectsOpen) {
      const t = setTimeout(() => setProjectsVisible(true), 50);
      return () => clearTimeout(t);
    } else {
      setProjectsVisible(false);
    }
  }, [projectsOpen]);

  useEffect(() => {
    if (tasksOpen) {
      const t = setTimeout(() => setTasksVisible(true), 50);
      return () => clearTimeout(t);
    } else {
      setTasksVisible(false);
    }
  }, [tasksOpen]);

  const navItems = [
    { label: 'New task', icon: PenSquare, path: '/app', active: location.pathname === '/app' },
    { label: 'Agents', icon: Settings, path: '/app/agents', active: location.pathname === '/app/agents' },
    { label: 'Search', icon: Search, path: '#' },
    { label: 'Library', icon: BookOpen, path: '#' }
  ];

  const handleNavClick = (path) => {
    if (path !== '#') {
      navigate(path);
    }
    setMobileOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-0.5 cursor-pointer" onClick={() => navigate('/app')}>
          <ManusLogo size={20} color="white" />
          {!collapsed && <ManusWordmark height={20} color="white" />}
        </div>
        <button
          onClick={onToggle}
          className="text-gray-500 hover:text-white transition-colors hidden lg:block p-1 rounded hover:bg-[#2a2a2e]"
        >
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="text-gray-500 hover:text-white transition-colors lg:hidden"
        >
          <X size={16} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-2 space-y-0.5 mt-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.path)}
              className={`sidebar-link w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-all duration-200 ${
                item.active
                  ? 'bg-[#2a2a2e] text-white'
                  : 'text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50 hover:translate-x-[3px]'
              }`}
            >
              <Icon size={16} strokeWidth={1.8} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Projects Section */}
      {!collapsed && (
        <div className="px-3 mt-5">
          <button
            onClick={() => setProjectsOpen(!projectsOpen)}
            className="flex items-center justify-between mb-1.5 w-full group"
          >
            <span className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">Projects</span>
            <div className="flex items-center gap-1">
              <Plus size={12} className="text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
              <ChevronDown
                size={12}
                className={`text-gray-500 transition-transform duration-300 ${projectsOpen ? '' : '-rotate-90'}`}
              />
            </div>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ease-in-out ${projectsOpen ? 'max-h-40' : 'max-h-0'}`}>
            <StaggeredItem index={0} isVisible={projectsVisible}>
              <button className="sidebar-link w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50 hover:translate-x-[3px] transition-all duration-200">
                <FolderPlus size={15} strokeWidth={1.8} />
                <span>New project</span>
              </button>
            </StaggeredItem>
          </div>
        </div>
      )}

      {/* All Tasks */}
      {!collapsed && (
        <div className="px-3 mt-3 flex-1 overflow-y-auto min-h-0">
          <button
            onClick={() => setTasksOpen(!tasksOpen)}
            className="flex items-center justify-between mb-1.5 w-full group"
          >
            <span className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">All tasks</span>
            <div className="flex items-center gap-1">
              <SlidersHorizontal size={12} className="text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100" />
              <ChevronDown
                size={12}
                className={`text-gray-500 transition-transform duration-300 ${tasksOpen ? '' : '-rotate-90'}`}
              />
            </div>
          </button>
          <div className={`space-y-0.5 overflow-hidden transition-all duration-300 ease-in-out ${tasksOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
            {mockTasks.map((task, idx) => {
              const Icon = taskIcons[task.icon] || FileText;
              return (
                <StaggeredItem key={task.id} index={idx} isVisible={tasksVisible}>
                  <button
                    className="sidebar-link w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50 hover:translate-x-[3px] transition-all duration-200 text-left group"
                  >
                    {task.status === 'running' ? (
                      <Sparkles size={14} className="text-yellow-500 animate-pulse flex-shrink-0" />
                    ) : (
                      <Icon size={14} className="flex-shrink-0 group-hover:scale-110 transition-transform duration-200" strokeWidth={1.8} />
                    )}
                    <span className="truncate">{task.title}</span>
                  </button>
                </StaggeredItem>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom - Premium Upgrade Card */}
      <div className="mt-auto px-3 pb-3">
        {!collapsed ? (
          <div className="upgrade-card relative overflow-hidden rounded-xl p-3 border border-[#3a3a3e]/30">
            {/* Gradient mesh background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2d1f4e] via-[#1a2744] to-[#1e3a2f] opacity-90" />
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(34, 211, 154, 0.1) 0%, transparent 50%)',
            }} />
            {/* Noise texture overlay */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }} />
            {/* Shimmer line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <Zap size={14} className="text-purple-300" />
                  <span className="text-white text-sm font-semibold">Free Plan</span>
                </div>
                <button className="bg-white/90 hover:bg-white text-[#1a1a1a] text-[11px] font-semibold px-3 py-1 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10">
                  Upgrade
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={11} className="text-gray-300" />
                  <span className="text-gray-300 text-[11px]">Daily credits</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-white text-[12px] font-medium">300</span>
                  <span className="text-gray-500 text-[11px]">/ 300</span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-purple-400 to-emerald-400 rounded-full" />
              </div>
            </div>
          </div>
        ) : (
          <button className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-[#2a2a2e] transition-colors">
            <Zap size={16} className="text-purple-400" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden text-gray-400 hover:text-white bg-[#1e1e22] p-2 rounded-lg"
      >
        <Menu size={18} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 bg-[#1a1a1e] border-r border-[#2a2a2e] transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: '240px' }}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col h-full bg-[#1a1a1e] border-r border-[#2a2a2e] transition-all duration-300 flex-shrink-0"
        style={{ width: collapsed ? '56px' : '240px' }}
      >
        <SidebarContent />
      </aside>
    </>
  );
};

export default Sidebar;
