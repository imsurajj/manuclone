import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { deleteChatSession, getStoredTasks } from '../lib/chat-store';
import ManusLogo, { ManusWordmark } from './ManusLogo';
import {
  PenSquare,
  Search,
  BookOpen,
  Plus,
  FolderPlus,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Menu,
  X,
  ChevronDown,
  Zap,
  Trash2,
  MoreHorizontal,
  Crown,
  Sparkles,
  ArrowUpRight,
  X as CloseIcon
} from 'lucide-react';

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

const Sidebar = ({
  collapsed,
  onToggle,
  mobileOpen: controlledMobileOpen,
  onMobileToggle,
  showMobileToggle = true,
  showDesktopToggle = true
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentChatId = useMemo(() => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('chatId') || location.state?.chatId || null;
  }, [location.search, location.state?.chatId]);
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [tasksOpen, setTasksOpen] = useState(true);
  const [projectsVisible, setProjectsVisible] = useState(true);
  const [tasksVisible, setTasksVisible] = useState(true);
  const [taskHistory, setTaskHistory] = useState([]);
  const [openTaskMenuId, setOpenTaskMenuId] = useState(null);
  const [upgradeDismissed, setUpgradeDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('manus.sidebarUpgradeDismissed') === 'true';
  });
  const menuRef = useRef(null);
  const mobileOpen = controlledMobileOpen ?? internalMobileOpen;
  const setMobileOpen = onMobileToggle ?? setInternalMobileOpen;

  useEffect(() => {
    const syncTasks = () => {
      const storedTasks = getStoredTasks();
      setTaskHistory(storedTasks);
    };

    syncTasks();
    window.addEventListener('storage', syncTasks);
    window.addEventListener('focus', syncTasks);
    window.addEventListener('manus-chat-store-updated', syncTasks);

    return () => {
      window.removeEventListener('storage', syncTasks);
      window.removeEventListener('focus', syncTasks);
      window.removeEventListener('manus-chat-store-updated', syncTasks);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (projectsOpen) {
      const t = setTimeout(() => setProjectsVisible(true), 50);
      return () => clearTimeout(t);
    }

    setProjectsVisible(false);
  }, [projectsOpen]);

  useEffect(() => {
    if (tasksOpen) {
      const t = setTimeout(() => setTasksVisible(true), 50);
      return () => clearTimeout(t);
    }

    setTasksVisible(false);
  }, [tasksOpen]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenTaskMenuId(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navItems = [
    { label: 'New task', icon: PenSquare, path: '/app' },
    { label: 'Search', icon: Search, path: '#' },
    { label: 'Library', icon: BookOpen, path: '#' }
  ];

  const handleNavClick = (path, label) => {
    if (path !== '#') {
      if (label === 'New task') {
        navigate('/app?fresh=1');
      } else {
        navigate(path);
      }
    }
    setMobileOpen(false);
  };

  const handleDeleteTask = (event, taskId) => {
    event.stopPropagation();
    deleteChatSession(taskId);
    setTaskHistory(getStoredTasks());
    setOpenTaskMenuId(null);

    if (currentChatId === taskId) {
      navigate('/app?fresh=1');
    }
  };

  const handleOpenTask = (event, taskId) => {
    event.stopPropagation();
    setOpenTaskMenuId(null);
    navigate(`/app?chatId=${taskId}`);
    setMobileOpen(false);
  };

  const handleDismissUpgrade = () => {
    setUpgradeDismissed(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('manus.sidebarUpgradeDismissed', 'true');
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-2.5 py-2.5 min-h-[56px]">
        <div className="flex items-center gap-1 cursor-pointer leading-none" onClick={() => navigate('/app')}>
          <ManusLogo size={22} color="white" />
          {!collapsed && <ManusWordmark height={22} color="white" />}
        </div>
        {showDesktopToggle && (
          <button
            onClick={onToggle}
            className="hidden lg:inline-flex items-center justify-center p-0 text-gray-500 transition-colors hover:text-white"
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        )}
        <button
          onClick={() => setMobileOpen(false)}
          className="text-gray-500 hover:text-white transition-colors lg:hidden"
        >
          <X size={16} />
        </button>
      </div>

      <nav className="px-2 space-y-0.5 mt-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.path, item.label)}
              className={`sidebar-link w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-all duration-200 ${
                isActive ? 'text-white' : 'text-gray-400'
              } hover:text-white hover:bg-[#2a2a2e]/50 hover:translate-x-[3px]`}
            >
              <Icon size={16} strokeWidth={1.8} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* {!collapsed && (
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
      )} */}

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
            {taskHistory.map((task, idx) => (
              <StaggeredItem key={task.id} index={idx} isVisible={tasksVisible}>
                <button
                  onClick={() => {
                    navigate(`/app?chatId=${task.id}`);
                    setMobileOpen(false);
                  }}
                  className={`sidebar-link relative w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] transition-all duration-200 text-left group ${
                    currentChatId === task.id
                      ? 'bg-[#2a2a2e] text-white'
                      : 'text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50 hover:translate-x-[3px]'
                  }`}
                >
                  <span className="truncate flex-1">{task.title}</span>
                  <div className="flex items-center gap-0.5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-150">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setOpenTaskMenuId((current) => (current === task.id ? null : task.id));
                      }}
                      className="p-1 rounded-md text-gray-500 hover:text-white hover:bg-[#34343a] transition-colors"
                      aria-label="More chat options"
                    >
                      <MoreHorizontal size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={(event) => handleDeleteTask(event, task.id)}
                      className="p-1 rounded-md text-gray-500 hover:text-red-300 hover:bg-[#34343a] transition-colors"
                      aria-label="Delete chat"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    {openTaskMenuId === task.id && (
                      <div
                        ref={menuRef}
                        className="absolute right-2 top-[calc(100%+6px)] z-20 min-w-[140px] overflow-hidden rounded-xl border border-[#34343a] bg-[#202025] py-1 shadow-[0_14px_34px_rgba(0,0,0,0.38)]"
                      >
                        <button
                          type="button"
                          onClick={(event) => handleOpenTask(event, task.id)}
                          className="flex w-full items-center justify-between px-3 py-2 text-left text-[12px] text-gray-300 transition-colors hover:bg-[#2a2a30] hover:text-white"
                        >
                          <span>Open chat</span>
                          <ArrowUpRight size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={(event) => handleDeleteTask(event, task.id)}
                          className="flex w-full items-center justify-between px-3 py-2 text-left text-[12px] text-gray-300 transition-colors hover:bg-[#2a2a30] hover:text-red-300"
                        >
                          <span>Delete</span>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}
                </button>
              </StaggeredItem>
            ))}
            {!taskHistory.length && (
              <div className="px-2.5 py-3 text-[12px] text-gray-500">
                No chats yet
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-auto px-3 pb-3">
        {!collapsed && !upgradeDismissed ? (
          <div className="rounded-2xl border border-[#2d2d33] bg-[#202025] px-3 py-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                  <Crown size={11} className="text-amber-300" />
                  Upgrade
                </div>
                <p className="mt-2 text-[12px] leading-5 text-gray-300">
                  Free plan with 300 daily credits.
                </p>
                <p className="mt-1 text-[11px] text-gray-500">
                  Upgrade for higher limits and priority access.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDismissUpgrade}
                className="rounded-md p-1 text-gray-500 transition-colors hover:bg-[#2a2a30] hover:text-white"
                aria-label="Dismiss upgrade"
              >
                <CloseIcon size={12} />
              </button>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={11} />
                  <span>Credits</span>
                </div>
                <span className="font-medium text-white">300 / 300</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#2b2b31]">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-[#8ea3ff] to-[#67e8f9]" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/app/settings?tab=billing')}
              className="group mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-white transition-colors hover:text-[#dbe5ff]"
            >
              <span>See plans</span>
              <ArrowUpRight size={12} className="transition-transform duration-200 group-hover:rotate-45" />
            </button>
          </div>
        ) : collapsed && !upgradeDismissed ? (
          <button
            type="button"
            onClick={() => navigate('/app/settings?tab=billing')}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-[#2a2a2e] transition-colors"
          >
            <Zap size={16} className="text-purple-400" />
          </button>
        ) : null}
      </div>
    </div>
  );

  return (
    <>
      {showMobileToggle && (
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="fixed top-4 left-4 z-50 lg:hidden rounded-md border border-[#2f2f34] bg-[#1e1e22] p-2 text-gray-400 hover:text-white"
          aria-label="Open sidebar"
        >
          <Menu size={18} />
        </button>
      )}

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full z-50 bg-[#1a1a1e] border-r border-[#2a2a2e] transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: '240px' }}
      >
        <SidebarContent />
      </aside>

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
