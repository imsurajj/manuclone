import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { mockTasks } from '../data/mock';
import ManusLogo from './ManusLogo';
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
  Users,
  LayoutGrid,
  GitBranch,
  SlidersHorizontal,
  Menu,
  X
} from 'lucide-react';

const taskIcons = {
  sparkles: Sparkles,
  globe: Globe,
  file: FileText
};

const Sidebar = ({ collapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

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
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/app')}>
          <ManusLogo size={24} className="text-white" />
          {!collapsed && <span className="text-white font-semibold text-lg">manus</span>}
        </div>
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-white transition-colors hidden lg:block"
        >
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="text-gray-400 hover:text-white transition-colors lg:hidden"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-2 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                item.active
                  ? 'bg-[#2a2a2e] text-white'
                  : 'text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50'
              }`}
            >
              <Icon size={18} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Projects Section */}
      {!collapsed && (
        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">Projects</span>
            <button className="text-gray-500 hover:text-white transition-colors">
              <Plus size={14} />
            </button>
          </div>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50 transition-colors">
            <FolderPlus size={18} />
            <span>New project</span>
          </button>
        </div>
      )}

      {/* All Tasks */}
      {!collapsed && (
        <div className="px-4 mt-4 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">All tasks</span>
            <button className="text-gray-500 hover:text-white transition-colors">
              <SlidersHorizontal size={14} />
            </button>
          </div>
          <div className="space-y-0.5">
            {mockTasks.map((task) => {
              const Icon = taskIcons[task.icon] || FileText;
              return (
                <button
                  key={task.id}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#2a2a2e]/50 transition-colors text-left"
                >
                  {task.status === 'running' ? (
                    <div className="relative">
                      <Sparkles size={16} className="text-yellow-500 animate-pulse" />
                    </div>
                  ) : (
                    <Icon size={16} />
                  )}
                  <span className="truncate">{task.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Bar */}
      <div className="mt-auto border-t border-[#2a2a2e] px-4 py-3">
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white transition-colors">
            <GitBranch size={18} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <LayoutGrid size={18} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <Users size={18} />
          </button>
          {!collapsed && (
            <span className="ml-auto text-xs text-gray-500 flex items-center gap-1">
              from <svg width="16" height="10" viewBox="0 0 512 256" className="inline-block ml-0.5"><path d="M115.4 45.7C94.3 22.2 64.4 6 34 6 15.2 6 0 21.4 0 40.5v175C0 234.8 15.2 250 34 250c30.4 0 60.3-16.2 81.4-39.7l139.2-165c13.8-15.3 33.2-25.3 54.4-25.3 18.8 0 34 15.2 34 34.5v0c0 19.3-15.2 34.5-34 34.5-21.2 0-40.6 10-54.4 25.3L115.4 45.7z" fill="#888"/><path d="M396.6 210.3c21.1 23.5 51 39.7 81.4 39.7 18.8 0 34-15.2 34-34.5v-175C512 21.2 496.8 6 478 6c-30.4 0-60.3 16.2-81.4 39.7L257.4 210.3c-13.8 15.3-33.2 25.3-54.4 25.3-18.8 0-34-15.2-34-34.5v0c0-19.3 15.2-34.5 34-34.5 21.2 0 40.6-10 54.4-25.3L396.6 210.3z" fill="#888"/></svg>
              <span className="font-semibold text-gray-400">Meta</span>
            </span>
          )}
        </div>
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
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 bg-[#1a1a1e] border-r border-[#2a2a2e] transition-transform duration-300 lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: '260px' }}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col h-full bg-[#1a1a1e] border-r border-[#2a2a2e] transition-all duration-300 flex-shrink-0`}
        style={{ width: collapsed ? '64px' : '260px' }}
      >
        <SidebarContent />
      </aside>
    </>
  );
};

export default Sidebar;
