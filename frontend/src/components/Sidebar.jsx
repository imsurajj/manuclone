import React, { useState } from 'react';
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
        <div className="flex items-center gap-0.5 cursor-pointer" onClick={() => navigate('/app')}>
          <ManusLogo size={22} color="white" />
          {!collapsed && <ManusWordmark height={22} color="white" />}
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
            <span className="ml-auto text-xs text-gray-500 flex items-center gap-1.5">
              from
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 7" fill="none" height="10">
                <path d="M25.859 0c-.864 0-1.54.65-2.15 1.477C22.869.407 22.168 0 21.327 0c-1.713 0-3.026 2.231-3.026 4.591 0 1.477.715 2.409 1.911 2.409.862 0 1.481-.407 2.582-2.332l.456-.811c.11.177.227.371.351.577l.516.869c1.007 1.685 1.568 2.255 2.582 2.255 1.166 0 1.816-.944 1.816-2.453C28.834 2.075 27.49 0 25.859 0zm-3.904 4.147c-.893 1.4-1.201 1.713-1.698 1.713s-.815-.449-.815-1.25c0-1.713.855-3.465 1.874-3.465.551 0 1.012.318 1.72 1.33-.671 1.028-1.077 1.672-1.077 1.672h-.004zm3.372-.178l-.617-1.03a9.91 9.91 0 00-.481-.75C24.784 1.33 25.245.902 25.789.902c1.135 0 2.042 1.67 2.042 3.722 0 .783-.257 1.236-.788 1.236s-.745-.336-1.71-1.896l.004.005z" fill="#888"/>
              </svg>
              <span className="font-medium text-gray-400">Meta</span>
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
