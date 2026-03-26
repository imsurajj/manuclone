// Mock data for Manus.im clone

export const mockUser = {
  name: "Sarah Chen",
  email: "sarah@example.com",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  plan: "Free",
  credits: 0,
  freeCredits: 0,
  dailyRefreshCredits: 300,
  refreshTime: "00:30"
};

export const mockTasks = [
  {
    id: "1",
    title: "Create a YouTube Video of Charact...",
    icon: "sparkles",
    status: "running"
  },
  {
    id: "2",
    title: "Do you know about Sendlume",
    icon: "globe",
    status: "completed"
  },
  {
    id: "3",
    title: "Customer Feedback App with Surve...",
    icon: "file",
    status: "completed"
  },
  {
    id: "4",
    title: "Uploaded Webpage Refer File",
    icon: "file",
    status: "completed"
  },
  {
    id: "5",
    title: "AI-Powered Tweet App with Thread...",
    icon: "file",
    status: "completed"
  }
];

export const mockQuickActions = [
  { id: "1", label: "Create slides", icon: "presentation" },
  { id: "2", label: "Build website", icon: "globe" },
  { id: "3", label: "Develop desktop apps", icon: "monitor" },
  { id: "4", label: "Design", icon: "palette" },
  { id: "5", label: "More", icon: "more" }
];

export const mockToolIntegrations = [
  { id: "1", name: "WhatsApp", color: "#25D366" },
  { id: "2", name: "Gmail", color: "#EA4335" },
  { id: "3", name: "Drive", color: "#4285F4" },
  { id: "4", name: "Dropbox", color: "#0061FF" },
  { id: "5", name: "Google", color: "#4285F4" },
  { id: "6", name: "Notion", color: "#FFFFFF" }
];

export const mockAgentMessages = [
  {
    id: "1",
    role: "assistant",
    content: "Hey there! I'm online as your personal agent. \ud83e\udd29\n\nI'm ready to dive in, but first\u2014what should I call you? And more importantly, do you have a name for me?\n\nAlso, let me know if you have a preferred reply style (like brief or detailed) or a specific tone you'd like me to use. What do you think?",
    timestamp: new Date(Date.now() - 300000)
  },
  {
    id: "2",
    role: "user",
    content: "hi",
    timestamp: new Date(Date.now() - 240000)
  },
  {
    id: "3",
    role: "assistant",
    content: "Hi there! How can I help you today?",
    timestamp: new Date(Date.now() - 180000)
  },
  {
    id: "4",
    role: "user",
    content: "are you linked now?",
    timestamp: new Date(Date.now() - 120000)
  }
];

export const mockProjects = [];

export const footerLinks = {
  product: [
    { label: "Pricing", href: "#" },
    { label: "Web app", href: "#" },
    { label: "AI design", href: "#" },
    { label: "AI slides", href: "#" },
    { label: "Manus browser operator", href: "#" },
    { label: "Wide Research", href: "#" },
    { label: "Mail Manus", href: "#" },
    { label: "Slack integration", href: "#" }
  ],
  resources: [
    { label: "Blog", href: "#" },
    { label: "Docs", href: "#" },
    { label: "Updates", href: "#" },
    { label: "Help center", href: "#" },
    { label: "Trust center", href: "#" },
    { label: "API", href: "#" },
    { label: "Team plan", href: "#" },
    { label: "Startups", href: "#" },
    { label: "Playbook", href: "#" },
    { label: "Brand assets", href: "#" }
  ],
  community: [
    { label: "Events", href: "#" },
    { label: "Fellows", href: "#" }
  ],
  compare: [
    { label: "VS ChatGPT", href: "#" },
    { label: "VS Lovable", href: "#" }
  ],
  download: [
    { label: "Mobile app", href: "#" },
    { label: "Desktop app", href: "#" },
    { label: "My Browser", href: "#" }
  ],
  business: [
    { label: "Team plan", href: "#" },
    { label: "SSO", href: "#" },
    { label: "API", href: "#" }
  ],
  company: [
    { label: "About us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "For business", href: "#" },
    { label: "For media", href: "#" },
    { label: "Terms of service", href: "#" },
    { label: "Privacy policy", href: "#" },
    { label: "Manage cookies", href: "#" }
  ]
};
