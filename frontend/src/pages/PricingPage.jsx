import React from 'react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    summary: 'For exploring the product and light personal use.',
    badge: 'Free',
    featured: false,
    cta: 'Start free',
    features: ['Basic chat', 'File uploads', 'Limited daily credits', 'Community support']
  },
  {
    name: 'Pro',
    price: '$24',
    period: '/month',
    summary: 'For builders who want more speed, context, and workflow depth.',
    badge: 'Most popular',
    featured: true,
    cta: 'Choose Pro',
    features: ['Higher limits', 'Priority models', 'More integrations', 'Faster responses']
  },
  {
    name: 'Team',
    price: '$79',
    period: '/seat',
    summary: 'For collaborative teams that need shared workflows and controls.',
    badge: 'Scale',
    featured: false,
    cta: 'Talk to sales',
    features: ['Shared workspaces', 'Admin controls', 'Advanced usage insights', 'Priority support']
  }
];

const rows = [
  {
    feature: 'Daily credits',
    detail: 'Refresh capacity available each day',
    values: ['300', '3,000', '10,000']
  },
  {
    feature: 'File uploads',
    detail: 'Documents, images, and task context',
    values: ['Basic', 'Expanded', 'Expanded']
  },
  {
    feature: 'Integrations',
    detail: 'Connected apps and workflow depth',
    values: ['Core', 'Advanced', 'Advanced']
  },
  {
    feature: 'Workspaces',
    detail: 'Separate operating environments',
    values: ['1', '3', 'Unlimited']
  },
  {
    feature: 'Support',
    detail: 'Response path and service level',
    values: ['Community', 'Priority email', 'Dedicated']
  }
];

const PricingPage = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F3_0%,#ECECEC_100%)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="max-w-[1120px] mx-auto px-6 pt-16 pb-12">
          <div className="max-w-[760px] mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#555] shadow-[0px_8px_20px_rgba(0,0,0,0.04)]">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1a1a] text-white">
                <Sparkles size={11} />
              </div>
              Pricing overview
            </div>
            <h1 className="mt-5 text-[#1a1a1a] text-4xl sm:text-5xl font-serif italic leading-tight">
              Pick a plan that grows with your <span className="underline decoration-black/20 underline-offset-[10px]">workflow</span>, not your overhead.
            </h1>
            <p className="mt-4 text-[15px] text-[#666] leading-7">
              Clear tiers, more room to scale, and a cleaner way to understand what you get at each level.
            </p>
          </div>

          <div className="mt-14 border-y border-black/10">
            <div className="grid lg:grid-cols-3">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  className={`py-8 ${index > 0 ? 'border-t border-black/10 lg:border-t-0 lg:border-l lg:border-black/10' : ''} ${plan.featured ? 'bg-black/[0.02]' : ''}`}
                >
                  <div className="px-6">
                    <div className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${plan.featured ? 'bg-[#1a1a1a] text-white' : 'bg-black/5 text-[#666]'}`}>
                      {plan.badge}
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold text-[#1a1a1a]">{plan.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-[#666]">{plan.summary}</p>

                    <div className="mt-8 flex items-end gap-1 text-[#1a1a1a]">
                      <span className="text-4xl font-semibold">{plan.price}</span>
                      <span className="text-[#777]">{plan.period}</span>
                    </div>

                    <button
                      type="button"
                      className={`group mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${plan.featured ? 'bg-[#1a1a1a] text-white hover:bg-[#2a2a2a]' : 'bg-[#f4f4f4] text-[#1a1a1a] hover:bg-[#ebebeb]'}`}
                    >
                      {plan.cta}
                      <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:rotate-45" />
                    </button>

                    <div className="my-6 h-px bg-black/8" />

                    <div className="space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 text-sm text-[#333]">
                          <div className="h-6 w-6 rounded-full flex items-center justify-center bg-black/5">
                            <Check size={14} />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-[1120px] mx-auto px-6 pb-20">
          <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] table-fixed">
                <colgroup>
                  <col className="w-[34%]" />
                  <col className="w-[22%]" />
                  <col className="w-[22%]" />
                  <col className="w-[22%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-black/10 bg-[#f7f7f7]">
                    <th className="px-6 py-5 text-left">
                      <div className="text-[11px] uppercase tracking-[0.16em] text-[#777]">Feature</div>
                      <div className="mt-1 text-sm font-semibold text-[#1a1a1a]">Plan comparison</div>
                    </th>
                    <th className="px-6 py-5 text-left">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Starter</div>
                      <div className="mt-1 text-sm font-semibold text-[#1a1a1a]">$0<span className="ml-1 text-xs font-normal text-[#777]">/month</span></div>
                    </th>
                    <th className="bg-[#f1f1f1] px-6 py-5 text-left">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Pro</div>
                      <div className="mt-1 text-sm font-semibold text-[#1a1a1a]">$24<span className="ml-1 text-xs font-normal text-[#777]">/month</span></div>
                    </th>
                    <th className="px-6 py-5 text-left">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777]">Team</div>
                      <div className="mt-1 text-sm font-semibold text-[#1a1a1a]">$79<span className="ml-1 text-xs font-normal text-[#777]">/seat</span></div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={row.feature} className={index > 0 ? 'border-t border-black/8' : ''}>
                      <td className="px-6 py-4 align-top">
                        <div className="text-sm font-medium text-[#1a1a1a]">{row.feature}</div>
                        <div className="mt-1 text-xs leading-5 text-[#777]">{row.detail}</div>
                      </td>
                      <td className="px-6 py-4 align-top text-sm text-[#666]">{row.values[0]}</td>
                      <td className="bg-black/[0.03] px-6 py-4 align-top text-sm font-medium text-[#1a1a1a]">{row.values[1]}</td>
                      <td className="px-6 py-4 align-top text-sm text-[#666]">{row.values[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PricingPage;
