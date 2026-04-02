import React, { useMemo, useState } from 'react';
import Sidebar from '../components/Sidebar';
import {
  Blocks,
  Calendar,
  Cloud,
  Mail,
  MessageSquare,
  Plug,
  Workflow
} from 'lucide-react';
import { integrationTools } from '../data/app-content';

const toolIcons = {
  message: MessageSquare,
  mail: Mail,
  cloud: Cloud,
  blocks: Blocks,
  calendar: Calendar,
  workflow: Workflow
};

const AppIntegrationsPage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const groupedTools = useMemo(() => {
    return integrationTools.reduce((acc, tool) => {
      if (!acc[tool.category]) acc[tool.category] = [];
      acc[tool.category].push(tool);
      return acc;
    }, {});
  }, []);

  return (
    <div className="flex h-screen bg-[#1e1e22] overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-[#2a2a2e] flex-shrink-0">
          <div className="pl-10 lg:pl-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">
              <Plug size={13} />
              Integrations
            </div>
            <h1 className="mt-1 text-xl font-semibold text-white">Tool connections</h1>
          </div>
          <button className="rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-[#1a1a1a] transition-colors duration-200 hover:bg-[#eceff3]">
            Browse all tools
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
            <section className="rounded-[30px] border border-[#2f2f34] bg-[linear-gradient(180deg,#25252a_0%,#212126_100%)] px-6 py-6">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Connection directory</div>
                  <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-white">
                    Connect the tools your team already uses without breaking the product workflow.
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                    The directory is driven by shared data, so new tools can be added cleanly while keeping the layout consistent.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-white/6 bg-black/10 px-4 py-4">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Available</div>
                    <div className="mt-2 text-3xl font-semibold text-white">{integrationTools.length}</div>
                  </div>
                  <div className="rounded-2xl border border-white/6 bg-black/10 px-4 py-4">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Categories</div>
                    <div className="mt-2 text-3xl font-semibold text-white">{Object.keys(groupedTools).length}</div>
                  </div>
                  <div className="rounded-2xl border border-white/6 bg-black/10 px-4 py-4">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Connected</div>
                    <div className="mt-2 text-3xl font-semibold text-white">1</div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-6 space-y-6">
              {Object.entries(groupedTools).map(([category, tools]) => (
                <div key={category} className="rounded-[28px] border border-[#2f2f34] bg-[#232327] overflow-hidden">
                  <div className="border-b border-[#2f2f34] px-6 py-4">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">{category}</div>
                  </div>

                  <div className="divide-y divide-[#2f2f34]">
                    {tools.map((tool) => {
                      const Icon = toolIcons[tool.icon] || Plug;

                      return (
                        <div key={tool.id} className="px-6 py-5">
                          <div className="flex items-center justify-between gap-5">
                            <div className="flex min-w-0 items-center gap-4">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2d2d33] text-white">
                                <Icon size={18} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-white">{tool.name}</div>
                                <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-400">
                                  {tool.description}
                                </p>
                              </div>
                            </div>

                            <button className="shrink-0 rounded-xl border border-[#3a3a3e] bg-[#1d1d21] px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:border-[#4a4a4e] hover:bg-[#2a2a2e]">
                              Connect
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppIntegrationsPage;
