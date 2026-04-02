import React from 'react';
import {
  ArrowUpRight,
  Check,
  FileStack,
  FolderOpen,
  FileText,
  Sparkles,
  Database,
  Link2,
  Workflow,
  MessagesSquare
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const heroPoints = [
  'Upload files of any type',
  'Keep them available as working context',
  'Receive more personal responses',
  'Continue building knowledge over time'
];

const featureSections = [
  {
    id: 'memory',
    eyebrow: 'Persistent context',
    title: 'Your files stay useful beyond a single prompt.',
    description:
      'Users can upload material once and let the assistant keep using it as working context for future responses, which makes the overall workflow more stable and less repetitive.',
    points: [
      'Works across different file types',
      'Reduces repeated prompting',
      'Keeps project context in one place'
    ],
    align: 'image-left',
    visual: 'files'
  },
  {
    id: 'personalized',
    eyebrow: 'Personalized answers',
    title: 'Responses become more relevant to the user\'s own material.',
    description:
      'The assistant can respond with better continuity because it is working from uploaded references, notes, and project files instead of only generic model knowledge.',
    points: [
      'More grounded follow-up answers',
      'Better continuity across sessions',
      'Less generic output'
    ],
    align: 'image-right',
    visual: 'response'
  },
  {
    id: 'expandable',
    eyebrow: 'Expandable foundation',
    title: 'The workflow can grow from files today to integrations later.',
    description:
      'File memory is the core capability now, but the product structure is designed to support more connected tools, richer workflows, and broader operating context over time.',
    points: [
      'Supports future integrations',
      'Fits long-running workflows',
      'Scales with user knowledge'
    ],
    align: 'image-left',
    visual: 'network'
  }
];

const renderVisual = (type) => {
  if (type === 'files') {
    return (
      <div className="relative px-2 py-2">
        <div className="absolute -right-8 top-0 h-40 w-40 rounded-full bg-[#f2d7ae]/60 blur-3xl" />
        <div className="absolute left-6 top-28 h-24 w-24 rounded-full bg-[#d8e6f5]/55 blur-3xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#8a7e70]">Stored knowledge</div>
            <div className="mt-2 max-w-[320px] text-2xl font-semibold leading-tight text-[#1a1a1a]">
              A workspace shaped by the files users already trust.
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1a1a1a] shadow-[0px_8px_20px_rgba(0,0,0,0.06)]">
            <Database size={20} />
          </div>
        </div>

        <div className="relative mt-8 space-y-3">
          {[
            { icon: FileText, name: 'Research brief.pdf', meta: 'Reference file' },
            { icon: FileText, name: 'Meeting notes.docx', meta: 'Personal context' },
            { icon: FolderOpen, name: 'Project archive', meta: 'Mixed assets' }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.name} className="flex items-center gap-3 rounded-2xl bg-white/86 px-4 py-4 shadow-[0px_10px_26px_rgba(0,0,0,0.04)] backdrop-blur">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1ece6] text-[#1a1a1a]">
                  <Icon size={16} />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#1a1a1a]">{item.name}</div>
                  <div className="text-xs text-[#7a7a7a]">{item.meta}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'response') {
    return (
      <div className="relative px-2 py-2">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#dce9f6] blur-3xl" />

        <div className="relative flex items-center justify-between">
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#777]">Assistant output</div>
          <div className="inline-flex items-center gap-1 rounded-full bg-[#ebf2f8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#58708a]">
            <Sparkles size={11} />
            Personalized
          </div>
        </div>

        <div className="relative mt-4 rounded-[24px] bg-white px-4 py-4 shadow-[0px_10px_28px_rgba(0,0,0,0.04)]">
          <div className="text-sm leading-7 text-[#333]">
            I used your uploaded documents, notes, and working references to answer this with your own context in mind. That means fewer generic suggestions and less repeated setup.
          </div>
        </div>

        <div className="relative mt-4 grid grid-cols-2 gap-3">
          {[
            { label: 'Tone', value: 'Context-aware' },
            { label: 'Memory', value: 'Persistent' },
            { label: 'References', value: 'User-owned' },
            { label: 'Use case', value: 'Ongoing work' }
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-white/86 px-3 py-3">
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#777]">{item.label}</div>
              <div className="mt-2 text-sm font-semibold text-[#1a1a1a]">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative px-2 py-2">
      <div className="absolute left-4 top-4 h-24 w-24 rounded-full bg-[#efe3d4] blur-3xl" />

      <div className="relative text-[11px] uppercase tracking-[0.18em] text-[#777]">Platform growth</div>
      <div className="mt-3 text-2xl font-semibold text-[#1a1a1a]">A foundation designed to expand.</div>

      <div className="relative mt-8 grid grid-cols-3 gap-3">
        {[
          { icon: FileStack, label: 'Files' },
          { icon: Workflow, label: 'Workflows' },
          { icon: Link2, label: 'Integrations' }
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex flex-col items-center rounded-2xl bg-white/88 px-3 py-5">
              <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${index === 1 ? 'bg-[#d7e4f2] text-[#1a1a1a]' : 'bg-[#f2eee8] text-[#1a1a1a]'}`}>
                <Icon size={18} />
              </div>
              <div className="mt-3 text-sm font-medium text-[#1a1a1a]">{item.label}</div>
            </div>
          );
        })}
      </div>

      <div className="relative mt-5 rounded-2xl bg-white px-4 py-4">
        <div className="text-sm leading-7 text-[#555]">
          Start with file memory now. Add more connected tools and richer operating context as the platform evolves.
        </div>
      </div>
    </div>
  );
};

const FeaturesPage = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F3_0%,#ECECEC_100%)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="max-w-[1120px] mx-auto px-6 pt-16 pb-16">
          <div className="max-w-[760px] mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#555] shadow-[0px_8px_20px_rgba(0,0,0,0.04)]">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1a1a] text-white">
                <FileStack size={11} />
              </div>
              Features overview
            </div>
            <h1 className="mt-5 text-[#1a1a1a] text-4xl sm:text-5xl font-serif italic leading-tight">
              A workspace where <span className="underline decoration-black/20 underline-offset-[10px]">your files</span> shape every answer.
            </h1>
            <p className="mt-5 text-[15px] leading-7 text-[#666]">
              Upload files of any kind, let the assistant understand them, and keep that context available for future work. That creates a more personal, more consistent operating layer over time.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777]">Primary feature</div>
              <h2 className="mt-3 text-3xl font-semibold text-[#1a1a1a] leading-tight">
                Upload any file, keep it in memory, and get answers that feel more personal.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#666]">
                Users can keep uploading material without worrying about file categories, and the assistant can continue working from that knowledge during future conversations.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {heroPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-2xl bg-white/72 px-4 py-4 border border-black/6">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/5">
                      <Check size={14} className="text-[#1a1a1a]" />
                    </div>
                    <p className="text-sm leading-6 text-[#333]">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-[#1a1a1a] px-4 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2a2a2a]"
                >
                  Start with your files
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:rotate-45" />
                </button>
              </div>
            </div>

            <div>{renderVisual('files')}</div>
          </div>
        </section>

        <section className="max-w-[1120px] mx-auto px-6 pb-20 space-y-20">
          {featureSections.map((section) => {
            const imageFirst = section.align === 'image-left';

            const textBlock = (
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777]">{section.eyebrow}</div>
                <h3 className="mt-3 text-3xl font-semibold text-[#1a1a1a] leading-tight">{section.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#666]">{section.description}</p>
                <div className="mt-6 space-y-3">
                  {section.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/5">
                        <Check size={14} className="text-[#1a1a1a]" />
                      </div>
                      <p className="text-sm leading-6 text-[#333]">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            );

            const visualBlock = <div>{renderVisual(section.visual)}</div>;

            return (
              <div key={section.id} className="grid gap-10 lg:grid-cols-2 lg:items-center">
                {imageFirst ? visualBlock : textBlock}
                {imageFirst ? textBlock : visualBlock}
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturesPage;
