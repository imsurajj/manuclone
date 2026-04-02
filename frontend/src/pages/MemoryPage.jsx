import React from 'react';
import {
  ArrowUpRight,
  Check,
  Database,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Filter,
  FolderOpen,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const memoryStats = [
  { label: 'Stored files', value: '248', note: 'Across all workspaces' },
  { label: 'Total size', value: '18.4 GB', note: 'No file-type restriction' },
  { label: 'Collections', value: '12', note: 'Grouped by topic or client' }
];

const fileRows = [
  { name: 'Q2 strategy brief.pdf', type: 'PDF', size: '2.4 MB', updated: '2 hours ago', icon: FileText },
  { name: 'Customer interviews.xlsx', type: 'Sheet', size: '1.1 MB', updated: 'Yesterday', icon: FileSpreadsheet },
  { name: 'Brand references.zip', type: 'Archive', size: '6.8 MB', updated: 'Mar 29', icon: FileArchive },
  { name: 'Product screenshots.png', type: 'Image', size: '14.2 MB', updated: 'Mar 27', icon: FileImage }
];

const actions = [
  'Upload files from one place',
  'Rename and organize entries quickly',
  'Delete outdated context when it is no longer useful',
  'Keep long-term knowledge ready for future answers'
];

const MemoryPage = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F3_0%,#ECECEC_100%)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="max-w-[1120px] mx-auto px-6 pt-16 pb-12">
          <div className="max-w-[780px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#555] shadow-[0px_8px_20px_rgba(0,0,0,0.04)]">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1a1a] text-white">
                <Database size={11} />
              </div>
              Memory
            </div>
            <h1 className="mt-5 text-[#1a1a1a] text-4xl sm:text-5xl font-serif italic leading-tight">
              Keep your files in one memory layer the assistant can keep using.
            </h1>
            <p className="mt-5 max-w-[700px] text-[15px] leading-7 text-[#666]">
              Upload any file type, organize it cleanly, and manage the full lifecycle from one place. The goal is simple:
              keep trusted material available so future answers stay grounded in your own context.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {memoryStats.map((item) => (
              <div key={item.label} className="border-y border-black/10 py-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">{item.label}</div>
                <div className="mt-2 text-3xl font-semibold text-[#1a1a1a]">{item.value}</div>
                <div className="mt-2 text-sm text-[#666]">{item.note}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-[1120px] mx-auto px-6 pb-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="border-y border-black/10 py-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Knowledge library</div>
                  <h2 className="mt-2 text-2xl font-semibold text-[#1a1a1a]">Upload, edit, organize, and remove files with less friction.</h2>
                </div>
                <button
                  type="button"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-[#1a1a1a] px-4 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2a2a2a]"
                >
                  Upload files
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:rotate-45" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3.5 py-3 text-sm text-[#666] md:min-w-[320px]">
                  <Search size={16} className="text-[#777]" />
                  <span>Search files, folders, or tags</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-[#1a1a1a] transition-colors hover:bg-[#f7f7f7]">
                    <Filter size={15} />
                    Filter
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm text-[#1a1a1a] transition-colors hover:bg-[#f7f7f7]">
                    <FolderOpen size={15} />
                    New collection
                  </button>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-[24px] border border-black/10 bg-white">
                <div className="grid grid-cols-[1.4fr_0.55fr_0.45fr_0.55fr_0.35fr] gap-3 border-b border-black/8 px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">
                  <div>Name</div>
                  <div>Type</div>
                  <div>Size</div>
                  <div>Updated</div>
                  <div className="text-right">Actions</div>
                </div>

                {fileRows.map((file, index) => {
                  const Icon = file.icon;

                  return (
                    <div
                      key={file.name}
                      className={`grid grid-cols-[1.4fr_0.55fr_0.45fr_0.55fr_0.35fr] gap-3 px-5 py-4 ${index > 0 ? 'border-t border-black/8' : ''}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                          <Icon size={17} />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[#1a1a1a]">{file.name}</div>
                          <div className="text-xs text-[#777]">Available in future chats</div>
                        </div>
                      </div>
                      <div className="text-sm text-[#666] self-center">{file.type}</div>
                      <div className="text-sm text-[#666] self-center">{file.size}</div>
                      <div className="text-sm text-[#666] self-center">{file.updated}</div>
                      <div className="flex items-center justify-end gap-1 self-center">
                        <button className="rounded-lg p-2 text-[#777] transition-colors hover:bg-[#f4f4f4] hover:text-[#1a1a1a]" aria-label="Edit file">
                          <Pencil size={15} />
                        </button>
                        <button className="rounded-lg p-2 text-[#777] transition-colors hover:bg-[#f4f4f4] hover:text-[#1a1a1a]" aria-label="More actions">
                          <MoreHorizontal size={15} />
                        </button>
                        <button className="rounded-lg p-2 text-[#777] transition-colors hover:bg-[#f4f4f4] hover:text-[#b42318]" aria-label="Delete file">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-8">
              <div className="border-y border-black/10 py-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">What this page covers</div>
                <div className="mt-4 space-y-4">
                  {actions.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/5">
                        <Check size={14} className="text-[#1a1a1a]" />
                      </div>
                      <p className="text-sm leading-6 text-[#333]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-y border-black/10 py-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Upload flow</div>
                <div className="mt-4 rounded-[26px] bg-white px-5 py-5 shadow-[0px_10px_28px_rgba(0,0,0,0.04)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                    <Upload size={22} />
                  </div>
                  <div className="mt-4 text-lg font-semibold text-[#1a1a1a]">Drop anything in one upload area.</div>
                  <p className="mt-2 text-sm leading-7 text-[#666]">
                    Documents, images, archives, spreadsheets, notes, and mixed project material can all enter through the same flow.
                  </p>
                  <button
                    type="button"
                    className="group mt-5 inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-[#f6f6f6] px-4 py-3 text-sm font-medium text-[#1a1a1a] transition-colors duration-200 hover:bg-[#ececec]"
                  >
                    Add files
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MemoryPage;
