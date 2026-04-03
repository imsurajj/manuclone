import React, { useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  Bell,
  Camera,
  Check,
  ChevronDown,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  Gift,
  Globe,
  History,
  Key,
  LayoutDashboard,
  Loader2,
  Monitor,
  Shield,
  Smartphone,
  Trash2,
  User,
  Wallet,
  Zap
} from 'lucide-react';

const defaultProfile = {
  firstName: 'Alex',
  lastName: 'Morgan',
  email: 'alex@noctra.ai',
  imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80'
};

const defaultSessions = [
  {
    id: 'current-session',
    deviceName: 'Chrome on Windows',
    location: 'Kolkata, India',
    lastActive: 'Active now',
    current: true,
  },
  {
    id: 'iphone-session',
    deviceName: 'iPhone App',
    location: 'Kolkata, India',
    lastActive: '2 hours ago',
    current: false,
  },
  {
    id: 'safari-session',
    deviceName: 'Safari on MacBook',
    location: 'Remote session',
    lastActive: 'Yesterday',
    current: false,
  },
];

const storageFiles = [
  {
    id: 'storage-1',
    name: 'Q2 strategy brief.pdf',
    type: 'PDF',
    size: '2.4 MB',
    updated: '2 hours ago',
    source: 'Manual upload',
  },
  {
    id: 'storage-2',
    name: 'Customer interviews.xlsx',
    type: 'Sheet',
    size: '1.1 MB',
    updated: 'Yesterday',
    source: 'Drive sync',
  },
  {
    id: 'storage-3',
    name: 'Brand references.zip',
    type: 'Archive',
    size: '6.8 MB',
    updated: 'Mar 29',
    source: 'Manual upload',
  },
  {
    id: 'storage-4',
    name: 'Product screenshots.png',
    type: 'Image',
    size: '14.2 MB',
    updated: 'Mar 27',
    source: 'Desktop app',
  },
];

const storageFileIcons = {
  PDF: FileText,
  Sheet: FileSpreadsheet,
  Archive: FileArchive,
  Image: FileImage,
};

const getStorageType = (fileName) => {
  const extension = fileName.split('.').pop()?.toLowerCase();

  if (['pdf'].includes(extension)) return 'PDF';
  if (['xls', 'xlsx', 'csv'].includes(extension)) return 'Sheet';
  if (['zip', 'rar', '7z'].includes(extension)) return 'Archive';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(extension)) return 'Image';

  return 'Text';
};

const formatFileSize = (sizeInBytes) => {
  if (!sizeInBytes) return '0 KB';
  if (sizeInBytes >= 1024 * 1024) {
    return `${(sizeInBytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return `${Math.max(1, Math.round(sizeInBytes / 1024))} KB`;
};

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'audit', label: 'Audit Logs', icon: History },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'credits', label: 'Credits', icon: Zap },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'billing', label: 'Billing', icon: Wallet },
  { id: 'referrals', label: 'Referrals', icon: Gift },
  { id: 'storage', label: 'Space & Storage', icon: LayoutDashboard },
  { id: 'localization', label: 'Localization', icon: Globe },
  { id: 'danger', label: 'Delete Account', icon: Trash2, danger: true },
];

const sectionTitleClass = 'text-[15px] font-semibold text-white';
const sectionCopyClass = 'mt-1 text-[13px] leading-6 text-gray-500';
const sectionLabelClass = 'text-[11px] font-bold uppercase tracking-widest text-gray-600';
const valueTextClass = 'text-[13px] text-gray-300';
const actionButtonClass = 'inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/5';
const selectWrapClass = 'relative border-b border-white/10';
const minimalSelectClass = 'w-full appearance-none bg-[#1e1e22] px-0 py-3 pr-8 text-[13px] text-white outline-none';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [profile, setProfile] = useState(defaultProfile);
  const [firstName, setFirstName] = useState(defaultProfile.firstName);
  const [lastName, setLastName] = useState(defaultProfile.lastName);
  const [displayName, setDisplayName] = useState('Alex Morgan');
  const [role, setRole] = useState('Founder');
  const [company, setCompany] = useState('Noctra Labs');
  const [bio, setBio] = useState('Building founder tools, shaping product direction, and keeping context organized across the workspace.');
  const [language, setLanguage] = useState('English (US)');
  const [timeFormat, setTimeFormat] = useState('24h');
  const [timezone, setTimezone] = useState('Asia/Kolkata (GMT+5:30)');
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');
  const [notifications, setNotifications] = useState({
    product: true,
    security: true,
    marketing: false,
  });
  const [files, setFiles] = useState(storageFiles);
  const [isCopying, setIsCopying] = useState(null);
  const fileInputRef = useRef(null);
  const storageInputRef = useRef(null);

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopying(id);
      setTimeout(() => setIsCopying(null), 2000);
    } catch {
      setIsCopying(null);
    }
  };

  const handleUpdateProfile = async () => {
    setIsUpdating(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setProfile((current) => ({
      ...current,
      firstName,
      lastName,
    }));
    setIsUpdating(false);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setProfile((current) => ({ ...current, imageUrl }));
  };

  const handleStorageUpload = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (!selectedFiles.length) return;

    const uploadedFiles = selectedFiles.map((file, index) => ({
      id: `storage-upload-${Date.now()}-${index}`,
      name: file.name,
      type: getStorageType(file.name),
      size: formatFileSize(file.size),
      updated: 'Just now',
      source: 'Manual upload',
    }));

    setFiles((current) => [...uploadedFiles, ...current]);
    event.target.value = '';
  };

  const renderContent = () => {
    if (activeTab === 'profile') {
      return (
        <div className="animate-fadeIn space-y-10">
          <div className="flex items-center gap-6">
            <div className="group relative cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <img src={profile.imageUrl} alt="avatar" className="h-16 w-16 rounded-full border border-white/10 object-cover shadow-xl transition-all group-hover:opacity-60" />
              <Camera size={14} className="absolute inset-0 m-auto opacity-0 transition-opacity group-hover:opacity-100" />
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
            </div>
            <div>
              <h3 className={sectionTitleClass}>Account Identity</h3>
              <p className={sectionCopyClass}>JPG, PNG or GIF up to 2MB.</p>
            </div>
          </div>

          <div className="space-y-6 pt-2">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1.5">
                <label className={`ml-0.5 ${sectionLabelClass}`}>First Name</label>
                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full border-b border-white/10 bg-transparent pb-1 text-[13px] focus:outline-none" />
              </div>
              <div className="space-y-1.5">
                <label className={`ml-0.5 ${sectionLabelClass}`}>Last Name</label>
                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full border-b border-white/10 bg-transparent pb-1 text-[13px] focus:outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1.5">
                <label className={`ml-0.5 ${sectionLabelClass}`}>Display Name</label>
                <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full border-b border-white/10 bg-transparent pb-1 text-[13px] focus:outline-none" />
              </div>
              <div className="space-y-1.5">
                <label className={`ml-0.5 ${sectionLabelClass}`}>Role</label>
                <input type="text" value={role} onChange={(e) => setRole(e.target.value)} className="w-full border-b border-white/10 bg-transparent pb-1 text-[13px] focus:outline-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={`ml-0.5 ${sectionLabelClass}`}>Company</label>
              <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full border-b border-white/10 bg-transparent pb-1 text-[13px] focus:outline-none" />
            </div>

            <div className="space-y-1.5">
              <label className={`ml-0.5 ${sectionLabelClass}`}>Email</label>
              <div className={`border-b border-white/10 pb-1 ${valueTextClass}`}>{profile.email}</div>
            </div>

            <div className="space-y-2">
              <label className={`ml-0.5 ${sectionLabelClass}`}>Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="w-full resize-none border border-white/10 bg-transparent px-0 py-3 text-[13px] leading-6 text-gray-300 outline-none"
              />
            </div>

            <div className="border-b border-[#2a2a2e] pb-6">
              <div className={sectionLabelClass}>Profile preferences</div>
              {[
                ['Public profile', 'Control whether your name and avatar appear in shared spaces.'],
                ['Workspace identity', 'Use your display name across saved chats and generated output.'],
                ['Founder context', 'Keep role and company details available to personalize the workspace.'],
              ].map(([label, copy]) => (
                <div key={label} className="border-t border-white/5 py-4 first:border-t-0">
                  <div className="text-[13px] font-medium text-white">{label}</div>
                  <div className="mt-1 text-[13px] text-gray-500">{copy}</div>
                </div>
              ))}
            </div>

            <button
              onClick={handleUpdateProfile}
              disabled={isUpdating}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-[13px] font-semibold text-black transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isUpdating ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
              Save changes
            </button>
          </div>
        </div>
      );
    }

    if (activeTab === 'security') {
      return (
        <div className="animate-fadeIn space-y-8">
          <div>
            <h3 className={sectionTitleClass}>Security</h3>
            <p className={sectionCopyClass}>Manage active sessions and workspace protection.</p>
          </div>

          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={`mb-5 flex items-center gap-2 ${sectionLabelClass}`}>
              <Shield size={14} />
              Active sessions
            </div>
            <div className="space-y-0">
              {defaultSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between border-t border-white/5 py-4 first:border-t-0">
                  <div>
                    <div className="text-[13px] font-medium text-white">{session.deviceName}</div>
                    <div className="mt-1 text-[13px] text-gray-500">{session.location} • {session.lastActive}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${session.current ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-gray-400'}`}>
                    {session.current ? 'Current' : 'Signed in'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 border-b border-[#2a2a2e] pb-6 md:grid-cols-2">
            <div>
              <div className="flex items-center gap-3">
                <Smartphone size={18} className="text-sky-400" />
                <div>
                  <div className="text-[13px] font-semibold text-white">Two-step verification</div>
                  <div className="mt-1 text-[13px] text-gray-500">Add another layer to account access.</div>
                </div>
              </div>
              <button className={`mt-5 ${actionButtonClass}`}>
                Configure
              </button>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <Monitor size={18} className="text-emerald-400" />
                <div>
                  <div className="text-[13px] font-semibold text-white">Trusted devices</div>
                  <div className="mt-1 text-[13px] text-gray-500">Review and revoke stale device access.</div>
                </div>
              </div>
              <button className={`mt-5 ${actionButtonClass}`}>
                Review devices
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'audit') {
      return (
        <div className="animate-fadeIn space-y-6">
          <h3 className={sectionTitleClass}>Audit Logs</h3>
          {[
            ['Workspace export generated', 'Today, 11:42 AM'],
            ['API key copied from dashboard', 'Yesterday, 8:15 PM'],
            ['Billing seat count changed', 'Apr 1, 6:30 PM'],
          ].map(([title, time]) => (
            <div key={title} className="border-t border-[#2a2a2e] py-4 first:border-t-0">
              <div className="text-[13px] font-medium text-white">{title}</div>
              <div className="mt-1 text-[13px] text-gray-500">{time}</div>
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === 'api') {
      return (
        <div className="animate-fadeIn space-y-6">
          <div>
            <h3 className={sectionTitleClass}>API Keys</h3>
            <p className={sectionCopyClass}>Manage your workspace tokens and developer access.</p>
          </div>
          {[
            ['Workspace key', 'wk_live_********************'],
            ['Webhook secret', 'whsec_********************'],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-t border-[#2a2a2e] py-4 first:border-t-0">
              <div>
                <div className="text-[13px] font-medium text-white">{label}</div>
                <div className="mt-1 font-mono text-[13px] text-gray-400">{value}</div>
              </div>
              <button
                onClick={() => handleCopy(value, label)}
                className={actionButtonClass}
              >
                {isCopying === label ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === 'credits') {
      return (
        <div className="animate-fadeIn space-y-6">
          <h3 className={sectionTitleClass}>Credits</h3>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Usage snapshot</div>
            <div className="mt-3 flex items-end gap-1.5">
              <span className="text-[32px] font-semibold leading-none tracking-tight text-white">300</span>
              <span className="pb-[3px] text-[15px] font-medium leading-none text-white/60">/</span>
              <span className="pb-[3px] text-[12px] font-medium leading-none text-gray-500">500 left</span>
            </div>
            <div className="mt-2 text-[13px] text-gray-400">Resets today at 12:00 AM local time.</div>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              <div>
                <div className={sectionLabelClass}>Used today</div>
                <div className="mt-2 text-[20px] font-semibold text-white">200</div>
              </div>
              <div>
                <div className={sectionLabelClass}>7-day average</div>
                <div className="mt-2 text-[20px] font-semibold text-white">342/day</div>
              </div>
              <div>
                <div className={sectionLabelClass}>Peak day</div>
                <div className="mt-2 text-[20px] font-semibold text-white">481</div>
              </div>
            </div>
            <button onClick={() => setActiveTab('billing')} className="mt-6 rounded-xl bg-white px-4 py-2 text-[13px] font-semibold text-black transition-colors hover:bg-gray-200">
              View plans
            </button>
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Recent usage</div>
            {[
              ['Today', 'Chat completions and workspace actions', '200 credits used'],
              ['Yesterday', 'File processing and follow-up chats', '146 credits used'],
              ['Apr 1', 'Longer analysis session with uploads', '388 credits used'],
              ['Mar 31', 'Normal workspace activity', '274 credits used'],
            ].map(([day, summary, total]) => (
              <div key={day} className="flex items-start justify-between border-t border-white/5 py-4 first:border-t-0">
                <div>
                  <div className="text-[13px] font-medium text-white">{day}</div>
                  <div className="mt-1 text-[13px] text-gray-500">{summary}</div>
                </div>
                <div className="text-[13px] text-gray-300">{total}</div>
              </div>
            ))}
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Credit history</div>
            {[
              ['Base daily allowance', '+500', 'Every 24 hours'],
              ['Referral bonus', '+100', 'Mar 30'],
              ['Workspace overage', '-80', 'Mar 29'],
            ].map(([label, amount, when]) => (
              <div key={`${label}-${when}`} className="flex items-center justify-between border-t border-white/5 py-4 first:border-t-0">
                <div>
                  <div className="text-[13px] font-medium text-white">{label}</div>
                  <div className="mt-1 text-[13px] text-gray-500">{when}</div>
                </div>
                <div className={`text-[13px] ${amount.startsWith('+') ? 'text-emerald-400' : 'text-red-300'}`}>{amount}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'notifications') {
      return (
        <div className="animate-fadeIn space-y-4">
          <h3 className={sectionTitleClass}>Notifications</h3>
          {[
            ['Product updates', 'product'],
            ['Security notices', 'security'],
            ['Marketing emails', 'marketing'],
          ].map(([label, key]) => (
            <button
              key={key}
              onClick={() => setNotifications((current) => ({ ...current, [key]: !current[key] }))}
              className="flex w-full items-center justify-between border-t border-[#2a2a2e] py-4 text-left first:border-t-0"
            >
              <div>
                <div className="text-[13px] font-medium text-white">{label}</div>
                <div className="mt-1 text-[13px] text-gray-500">Control how updates reach you.</div>
              </div>
              <div className={`h-6 w-11 rounded-full p-1 transition-colors ${notifications[key] ? 'bg-emerald-500/80' : 'bg-white/10'}`}>
                <div className={`h-4 w-4 rounded-full bg-white transition-transform ${notifications[key] ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </button>
          ))}
        </div>
      );
    }

    if (activeTab === 'billing') {
      return (
        <div className="animate-fadeIn space-y-6">
          <h3 className={sectionTitleClass}>Billing</h3>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Plans</div>
            <div className="mt-4 grid gap-0 md:grid-cols-3 md:gap-8">
              {[
                [
                  'Free',
                  '$0/mo',
                  'For solo testing and everyday use.',
                  'Start with core workspace access and daily credits.',
                  ['300 daily credits', 'Single-user workspace', 'Saved history'],
                  'Current plan'
                ],
                [
                  'Pro',
                  '$24/mo',
                  'For deeper usage and faster workflows.',
                  'Best if you rely on the product daily and need more headroom.',
                  ['Higher daily limits', 'Priority performance', 'Longer memory'],
                  'Upgrade to Pro'
                ],
                [
                  'Team',
                  '$79/mo',
                  'For shared workspaces and team operations.',
                  'Built for collaboration, admin control, and multi-user context.',
                  ['Shared team workspace', 'Admin controls', 'Team billing'],
                  'Talk to sales'
                ],
              ].map(([name, price, summary, detail, points, cta]) => (
                <div key={name} className="border-t border-white/5 py-4 md:border-t-0 md:py-0">
                  <div className="flex items-center gap-2">
                    <div className="text-[13px] font-semibold text-white">{name}</div>
                    {name === 'Pro' ? (
                      <span className="rounded-full bg-white/6 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-gray-300">Popular</span>
                    ) : null}
                  </div>
                  <div className="mt-2 text-[22px] font-semibold text-white">{price}</div>
                  <div className="mt-2 text-[13px] text-gray-500">{summary}</div>
                  <div className="mt-1 text-[13px] text-gray-500">{detail}</div>
                  <div className="mt-4 space-y-2 text-[12px] text-gray-300">
                    {points.map((point) => (
                      <div key={point} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    className={`mt-4 rounded-xl px-3 py-2 text-[12px] font-medium transition-colors ${
                      name === 'Pro'
                        ? 'bg-white text-black hover:bg-gray-200'
                        : 'border border-white/10 text-white hover:bg-white/5'
                    }`}
                  >
                    {cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Billing details</div>
            {[
              ['Payment method', 'No payment method added'],
              ['Workspace owner', 'alex@noctra.ai'],
              ['Invoice delivery', 'Monthly billing emails enabled'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-t border-white/5 py-4 first:border-t-0">
                <div className="text-[13px] font-medium text-white">{label}</div>
                <div className="text-[13px] text-gray-400">{value}</div>
              </div>
            ))}
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Recent invoices</div>
            {[
              ['Apr 2026', '$0.00', 'Drafted'],
              ['Mar 2026', '$0.00', 'Paid'],
              ['Feb 2026', '$0.00', 'Paid'],
            ].map(([period, amount, status]) => (
              <div key={period} className="flex items-center justify-between border-t border-white/5 py-4 first:border-t-0">
                <div>
                  <div className="text-[13px] font-medium text-white">{period}</div>
                  <div className="mt-1 text-[13px] text-gray-500">Workspace subscription invoice</div>
                </div>
                <div className="text-right">
                  <div className="text-[13px] text-gray-300">{amount}</div>
                  <div className="mt-1 text-[13px] text-gray-500">{status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'referrals') {
      return (
        <div className="animate-fadeIn space-y-6">
          <h3 className={sectionTitleClass}>Referrals</h3>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className="text-[13px] text-gray-400">Invite other founders and earn bonus credits.</div>
            <div className="mt-5 flex items-center justify-between border-t border-white/5 py-4">
              <span className="font-mono text-[13px] text-gray-300">https://noctra.ai/r/alex-morgan</span>
              <button onClick={() => handleCopy('https://noctra.ai/r/alex-morgan', 'referral-link')} className={actionButtonClass}>
                {isCopying === 'referral-link' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'storage') {
      return (
        <div className="animate-fadeIn space-y-6">
          <h3 className={sectionTitleClass}>Space & Storage</h3>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className="flex items-center justify-between gap-10">
              <div className="min-w-0">
                <div className={sectionLabelClass}>Storage usage</div>
                <div className="mt-3 flex items-end gap-2">
                  <span className="text-[30px] font-semibold leading-none tracking-tight text-white">18.4</span>
                  <span className="pb-[3px] text-[15px] font-medium leading-none text-white/55">/</span>
                  <span className="pb-[3px] text-[13px] font-medium leading-none text-gray-500">50 GB</span>
                </div>
                <div className="mt-3 max-w-md text-[13px] leading-6 text-gray-500">
                  Files, memory assets, and synced uploads stay available across the workspace from one shared storage pool.
                </div>
                <input
                  ref={storageInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleStorageUpload}
                />
              </div>
              <button
                type="button"
                onClick={() => storageInputRef.current?.click()}
                className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-[linear-gradient(90deg,#ffffff_0%,#d8ffe5_100%)] px-4 py-2 text-[13px] font-semibold text-black transition-transform hover:scale-[1.01]"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black text-[12px] text-white">+</span>
                <span>Upload files</span>
              </button>
            </div>
            <div className="mt-6 overflow-hidden rounded-[22px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0.015)_100%)] px-4 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[13px] font-medium text-white">Workspace capacity</div>
                  <div className="mt-1 text-[13px] text-gray-500">36.8% used across uploads and synced sources.</div>
                </div>
                <div className="rounded-full bg-white/6 px-3 py-1 text-[11px] font-medium text-gray-300">
                  31.6 GB free
                </div>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/8">
                <div className="relative h-full w-[37%] rounded-full bg-[linear-gradient(90deg,#ffffff_0%,#d9ffe4_35%,#8affb2_100%)]">
                  <div className="absolute inset-y-0 right-0 w-12 bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.45)_100%)]" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] uppercase tracking-[0.14em] text-gray-500">
                <div>Docs 8.2 GB</div>
                <div>Media 6.1 GB</div>
                <div>Archives 4.1 GB</div>
              </div>
            </div>
            <div className="mt-4 grid gap-6 md:grid-cols-3">
              {[
                ['Stored files', `${files.length}`],
                ['Available space', '31.6 GB'],
                ['Last upload', '2 hours ago'],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className={sectionLabelClass}>{label}</div>
                  <div className="mt-2 text-[18px] font-semibold text-white">{value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Uploaded files</div>
            <div className="mt-3 space-y-0">
              {files.map((file) => {
                const Icon = storageFileIcons[file.type] || FileText;

                return (
                  <div key={file.id} className="flex items-center justify-between gap-4 border-t border-white/5 py-4 first:border-t-0">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-2xl bg-white/5 text-white">
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-medium text-white">{file.name}</div>
                        <div className="mt-1 text-[13px] text-gray-500">{file.type} • {file.size} • {file.source} • {file.updated}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFiles((current) => current.filter((item) => item.id !== file.id))}
                      className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-white/5 hover:text-red-300"
                      aria-label={`Delete ${file.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
              {!files.length ? (
                <div className="py-4 text-[13px] text-gray-500">No files in storage right now.</div>
              ) : null}
            </div>
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Storage behavior</div>
            {[
              ['Manual uploads', 'Files added here stay available across the workspace.'],
              ['Connected sources', 'Synced files from integrations also count toward storage usage.'],
              ['Delete handling', 'Deleting a file removes it from the workspace list immediately.'],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-white/5 py-4 first:border-t-0">
                <div className="text-[13px] font-medium text-white">{label}</div>
                <div className="mt-1 text-[13px] text-gray-500">{value}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'localization') {
      return (
        <div className="animate-fadeIn space-y-6">
          <h3 className={sectionTitleClass}>Localization</h3>
          <div className="border-b border-[#2a2a2e] pb-6">
            <p className={sectionCopyClass}>Set how dates, times, and language appear across the workspace.</p>
            <div className="grid gap-6 md:grid-cols-2">
              <label className="space-y-2">
                <span className={sectionLabelClass}>Language</span>
                <div className={selectWrapClass}>
                  <select value={language} onChange={(e) => setLanguage(e.target.value)} className={minimalSelectClass}>
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Hindi</option>
                    <option>German</option>
                  </select>
                  <ChevronDown size={14} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </label>
              <label className="space-y-2">
                <span className={sectionLabelClass}>Time format</span>
                <div className={selectWrapClass}>
                  <select value={timeFormat} onChange={(e) => setTimeFormat(e.target.value)} className={minimalSelectClass}>
                    <option>24h</option>
                    <option>12h</option>
                  </select>
                  <ChevronDown size={14} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </label>
              <label className="space-y-2">
                <span className={sectionLabelClass}>Timezone</span>
                <div className={selectWrapClass}>
                  <select value={timezone} onChange={(e) => setTimezone(e.target.value)} className={minimalSelectClass}>
                    <option>Asia/Kolkata (GMT+5:30)</option>
                    <option>UTC (GMT+0:00)</option>
                    <option>America/New_York (GMT-4:00)</option>
                    <option>Europe/London (GMT+1:00)</option>
                  </select>
                  <ChevronDown size={14} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </label>
              <label className="space-y-2">
                <span className={sectionLabelClass}>Date format</span>
                <div className={selectWrapClass}>
                  <select value={dateFormat} onChange={(e) => setDateFormat(e.target.value)} className={minimalSelectClass}>
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                  <ChevronDown size={14} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </label>
            </div>
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Preview</div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <div className="text-[13px] font-medium text-white">Current locale</div>
                <div className="mt-1 text-[13px] text-gray-500">{language}</div>
              </div>
              <div>
                <div className="text-[13px] font-medium text-white">Date example</div>
                <div className="mt-1 text-[13px] text-gray-500">
                  {dateFormat === 'MM/DD/YYYY' ? '04/03/2026' : dateFormat === 'YYYY-MM-DD' ? '2026-04-03' : '03/04/2026'}
                </div>
              </div>
              <div>
                <div className="text-[13px] font-medium text-white">Time example</div>
                <div className="mt-1 text-[13px] text-gray-500">{timeFormat === '12h' ? '5:42 PM' : '17:42'}</div>
              </div>
              <div>
                <div className="text-[13px] font-medium text-white">Timezone</div>
                <div className="mt-1 text-[13px] text-gray-500">{timezone}</div>
              </div>
            </div>
          </div>
          <div className="border-b border-[#2a2a2e] pb-6">
            <div className={sectionLabelClass}>Behavior</div>
            {[
              ['App language', 'Menus, labels, and common product copy follow the selected language.'],
              ['Date rendering', 'Invoices, activity logs, and timestamps use the chosen date format.'],
              ['Timezone sync', 'Workspace times align with your selected timezone for resets and billing.'],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-white/5 py-4 first:border-t-0">
                <div className="text-[13px] font-medium text-white">{label}</div>
                <div className="mt-1 text-[13px] text-gray-500">{value}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="animate-fadeIn space-y-6">
        <h3 className={sectionTitleClass}>Delete Account</h3>
        <div className="border-b border-red-500/20 pb-6">
          <div className="text-[13px] font-medium text-red-300">This action is irreversible.</div>
          <div className="mt-2 text-[13px] leading-6 text-red-200/70">
            Deleting the workspace removes chat history, uploaded files, and saved settings across the product.
          </div>
          <button className="mt-5 rounded-xl bg-red-500 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-red-400">
            Delete workspace
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#1e1e22] font-sans text-[#e1e1e3]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex min-w-0 flex-1 flex-col bg-[#1e1e22]">
        <header className="flex h-12 items-center gap-4 border-b border-[#2a2a2e] px-4">
          <button onClick={() => navigate('/app')} className="rounded-md p-1.5 text-gray-400 transition-colors hover:bg-white/5">
            <ArrowLeft size={16} />
          </button>
          <span className="text-[13px] font-medium tracking-tight">Settings Hub</span>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-56 space-y-0.5 overflow-y-auto border-r border-[#2a2a2e] px-2 pt-4 scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full rounded-lg px-3 py-1.5 text-[13px] transition-all duration-200 ${isActive
                    ? tab.danger ? 'bg-red-500/10 text-red-500' : 'bg-[#2a2a2e] text-white shadow-sm'
                    : tab.danger ? 'text-red-500/60 hover:text-red-500' : 'text-gray-400 hover:bg-[#2a2a2e]/40 hover:text-white'
                  } flex items-center gap-2.5 hover:translate-x-[2px]`}
                >
                  <Icon size={14} strokeWidth={2} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto px-12 py-10 scrollbar-hide">
            <div className="max-w-2xl">{renderContent()}</div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default SettingsPage;
