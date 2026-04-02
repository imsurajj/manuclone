import React from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Cloud,
  Database,
  Mail,
  MessageSquare,
  Plug,
  Plus,
  Settings2,
  Shield,
  Workflow
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const integrationCards = [
  {
    category: 'Communication',
    title: 'Slack',
    description: 'Send updates, capture threads, and route assistant output into team channels.',
    status: 'Connected',
    icon: MessageSquare
  },
  {
    category: 'Storage',
    title: 'Google Drive',
    description: 'Pull files into memory and keep source material easier to access over time.',
    status: 'Available',
    icon: Cloud
  },
  {
    category: 'Email',
    title: 'Gmail',
    description: 'Turn inbox context into tasks, summaries, and follow-up actions.',
    status: 'Available',
    icon: Mail
  },
  {
    category: 'Scheduling',
    title: 'Calendar',
    description: 'Coordinate meeting context, dates, and execution steps in one flow.',
    status: 'Available',
    icon: Calendar
  }
];

const integrationBenefits = [
  'Connect tools only when they add real context',
  'Keep external systems organized in one control layer',
  'Expand from files today to broader workflows later',
  'Manage permissions and connected sources from one page'
];

const IntegrationsPage = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F3_0%,#ECECEC_100%)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="max-w-[1120px] mx-auto px-6 pt-16 pb-12">
          <div className="max-w-[760px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#555] shadow-[0px_8px_20px_rgba(0,0,0,0.04)]">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1a1a] text-white">
                <Plug size={11} />
              </div>
              Integrations
            </div>
            <h1 className="mt-5 text-[#1a1a1a] text-4xl sm:text-5xl font-serif italic leading-tight">
              Connect the tools your workflow already depends on.
            </h1>
            <p className="mt-5 max-w-[680px] text-[15px] leading-7 text-[#666]">
              Bring external apps into the same operating layer so the assistant can work with files, messages, schedules,
              and connected systems without forcing everything through one manual flow.
            </p>
          </div>
        </section>

        <section className="max-w-[1120px] mx-auto px-6 pb-16">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="border-y border-black/10 py-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Connection hub</div>
                  <h2 className="mt-2 text-2xl font-semibold text-[#1a1a1a]">Review active tools, add new ones, and manage access with less overhead.</h2>
                </div>
                <button
                  type="button"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-[#1a1a1a] px-4 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2a2a2a]"
                >
                  Add integration
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:rotate-45" />
                </button>
              </div>

              <div className="mt-6 grid gap-4">
                {integrationCards.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="rounded-[24px] border border-black/10 bg-white px-5 py-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                            <Icon size={20} />
                          </div>
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">{item.category}</div>
                            <div className="mt-1 text-lg font-semibold text-[#1a1a1a]">{item.title}</div>
                            <p className="mt-2 max-w-[480px] text-sm leading-7 text-[#666]">{item.description}</p>
                          </div>
                        </div>
                        <div className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${item.status === 'Connected' ? 'bg-[#ebf6ef] text-[#166534]' : 'bg-[#f3f3f3] text-[#666]'}`}>
                          {item.status}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <button className="rounded-xl border border-black/10 bg-[#f6f6f6] px-3 py-2 text-sm text-[#1a1a1a] transition-colors hover:bg-[#ededed]">
                          Manage access
                        </button>
                        <button className="rounded-xl border border-black/10 bg-[#f6f6f6] px-3 py-2 text-sm text-[#1a1a1a] transition-colors hover:bg-[#ededed]">
                          Permissions
                        </button>
                        <button className="rounded-xl border border-black/10 bg-[#f6f6f6] px-3 py-2 text-sm text-[#1a1a1a] transition-colors hover:bg-[#ededed]">
                          Disconnect
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-8">
              <div className="border-y border-black/10 py-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Why this matters</div>
                <div className="mt-4 space-y-4">
                  {integrationBenefits.map((item) => (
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
                <div className="grid gap-4">
                  <div className="rounded-[24px] bg-white px-5 py-5 shadow-[0px_10px_28px_rgba(0,0,0,0.04)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                      <Workflow size={20} />
                    </div>
                    <div className="mt-4 text-lg font-semibold text-[#1a1a1a]">Build a broader operating layer over time.</div>
                    <p className="mt-2 text-sm leading-7 text-[#666]">
                      Start with a few core tools, then expand to more systems only when they improve execution and context quality.
                    </p>
                    <button
                      type="button"
                      className="group mt-5 inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-[#f6f6f6] px-4 py-3 text-sm font-medium text-[#1a1a1a] transition-colors duration-200 hover:bg-[#ececec]"
                    >
                      Explore categories
                      <Plus size={15} />
                    </button>
                  </div>

                  <div className="rounded-[24px] bg-white px-5 py-5 shadow-[0px_10px_28px_rgba(0,0,0,0.04)]">
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                          <Shield size={17} />
                        </div>
                        <div className="mt-3 text-sm font-medium text-[#1a1a1a]">Permissions</div>
                        <div className="mt-1 text-xs leading-5 text-[#777]">Clear access review</div>
                      </div>
                      <div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                          <Settings2 size={17} />
                        </div>
                        <div className="mt-3 text-sm font-medium text-[#1a1a1a]">Controls</div>
                        <div className="mt-1 text-xs leading-5 text-[#777]">Simple connection management</div>
                      </div>
                      <div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f3f3f3] text-[#1a1a1a]">
                          <Database size={17} />
                        </div>
                        <div className="mt-3 text-sm font-medium text-[#1a1a1a]">Context</div>
                        <div className="mt-1 text-xs leading-5 text-[#777]">Useful data in future runs</div>
                      </div>
                    </div>
                  </div>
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

export default IntegrationsPage;
