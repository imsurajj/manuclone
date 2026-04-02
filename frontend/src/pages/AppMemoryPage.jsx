import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import {
  ArrowUpRight,
  Database,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Search,
  Sparkles,
  Upload
} from 'lucide-react';
import { memoryFiles } from '../data/app-content';

const fileIcons = {
  PDF: FileText,
  Sheet: FileSpreadsheet,
  Archive: FileArchive,
  Image: FileImage,
  Text: FileText
};

const statusStyles = {
  Indexed: 'bg-[#1f3a32] text-[#8de2b3]',
  Ready: 'bg-[#1f2f3f] text-[#8ec5ff]',
  Processing: 'bg-[#3a2d1f] text-[#f3c58d]'
};

const featuredFiles = memoryFiles.slice(0, 3);

const AppMemoryPage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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
              <Database size={13} />
              Memory
            </div>
            <h1 className="mt-1 text-xl font-semibold text-white">Knowledge memory</h1>
          </div>
          <button className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-medium text-[#1a1a1a] transition-colors duration-200 hover:bg-[#eceff3]">
            <Upload size={15} />
            Upload files
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
            <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[30px] border border-[#2f2f34] bg-[linear-gradient(180deg,#25252a_0%,#212126_100%)] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
                      <Sparkles size={12} />
                      Persistent context
                    </div>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                      One place for the files your assistant should keep in working memory.
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                      Upload any format, keep important material available across conversations, and manage the library
                      without leaving the product workflow.
                    </p>
                  </div>
                  <div className="hidden md:flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-white">
                    <Database size={20} />
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/6 bg-black/10 px-4 py-4">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Stored files</div>
                    <div className="mt-2 text-3xl font-semibold text-white">248</div>
                    <div className="mt-2 text-sm text-gray-400">Across active collections</div>
                  </div>
                  <div className="rounded-2xl border border-white/6 bg-black/10 px-4 py-4">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Storage</div>
                    <div className="mt-2 text-3xl font-semibold text-white">18.4 GB</div>
                    <div className="mt-2 text-sm text-gray-400">Mixed file types supported</div>
                  </div>
                  <div className="rounded-2xl border border-white/6 bg-black/10 px-4 py-4">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500">Collections</div>
                    <div className="mt-2 text-3xl font-semibold text-white">12</div>
                    <div className="mt-2 text-sm text-gray-400">By topic, client, or project</div>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] border border-[#2f2f34] bg-[#232327] p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Recent uploads</div>
                    <div className="mt-1 text-lg font-semibold text-white">Active memory set</div>
                  </div>
                  <button className="inline-flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-white">
                    View all
                    <ArrowUpRight size={14} />
                  </button>
                </div>

                <div className="mt-5 space-y-3">
                  {featuredFiles.map((file) => {
                    const Icon = fileIcons[file.type] || FileText;

                    return (
                      <div key={file.id} className="rounded-2xl border border-[#2f2f34] bg-[#1d1d21] px-4 py-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2d2d33] text-white">
                            <Icon size={17} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium text-white">{file.name}</div>
                            <div className="mt-1 text-xs text-gray-500">{file.source} • {file.updated}</div>
                          </div>
                          <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${statusStyles[file.status] || 'bg-[#2d2d33] text-gray-300'}`}>
                            {file.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="mt-6 rounded-[30px] border border-[#2f2f34] bg-[#232327] overflow-hidden">
              <div className="border-b border-[#2f2f34] px-6 py-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Library</div>
                    <h2 className="mt-1 text-lg font-semibold text-white">Structured file directory</h2>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-[#34343a] bg-[#1d1d21] px-3.5 py-2.5 text-sm text-gray-400">
                    <Search size={15} />
                    <span>Search files, tags, or sources</span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px] table-fixed">
                  <colgroup>
                    <col className="w-[34%]" />
                    <col className="w-[11%]" />
                    <col className="w-[11%]" />
                    <col className="w-[14%]" />
                    <col className="w-[14%]" />
                    <col className="w-[16%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-[#2f2f34] bg-[#202025]">
                      <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">File</th>
                      <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Type</th>
                      <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Size</th>
                      <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Source</th>
                      <th className="px-6 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Updated</th>
                      <th className="px-6 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memoryFiles.map((file, index) => {
                      const Icon = fileIcons[file.type] || FileText;

                      return (
                        <tr key={file.id} className={index > 0 ? 'border-t border-[#2a2a2e]' : ''}>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#2d2d33] text-gray-200">
                                <Icon size={17} />
                              </div>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-white">{file.name}</div>
                                <div className="text-xs text-gray-500">Available in future chats</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-300">{file.type}</td>
                          <td className="px-6 py-4 text-sm text-gray-300">{file.size}</td>
                          <td className="px-6 py-4 text-sm text-gray-400">{file.source}</td>
                          <td className="px-6 py-4 text-sm text-gray-400">{file.updated}</td>
                          <td className="px-6 py-4 text-right">
                            <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${statusStyles[file.status] || 'bg-[#2d2d33] text-gray-300'}`}>
                              {file.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppMemoryPage;
