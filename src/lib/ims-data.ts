export interface Project {
  id: string;
  name: string;
  code: string;
  client: string;
  category: "Mobile App" | "Web & Cloud" | "Blockchain / Web3" | "AI & Integration";
  status: "In Discovery" | "Development" | "Code Review" | "Staging QA" | "Deployed";
  health: "On Track" | "At Risk" | "Delayed";
  progress: number;
  budget: string;
  spent: string;
  deadline: string;
  lead: string;
  team: string[];
  techStack: string[];
  description: string;
}

export interface InternalTeamMember {
  id: string;
  name: string;
  role: string;
  department: "Executive" | "Core Engineering" | "Mobile & Frontend" | "AI & Web3" | "Cloud & DevOps";
  email: string;
  avatar: string;
  availability: "Available" | "Busy" | "In Review" | "Leave";
  activeTasks: number;
  hoursThisWeek: number;
  skills: string[];
}

export interface ClientAccount {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  activeContracts: number;
  totalValue: string;
  slaTier: "Enterprise 24/7" | "Standard Business" | "Priority";
  status: "Active" | "Contract Renewal" | "Prospect";
}

export interface CloudflareServiceStatus {
  service: string;
  type: "Pages" | "Worker Gateway" | "Zero Trust Access" | "DNS / SSL";
  domainOrTarget: string;
  status: "Operational" | "Degraded" | "Maintenance";
  uptime: string;
  latency: string;
  requests24h: string;
  lastDeployed: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: "deploy" | "commit" | "security" | "project" | "billing";
}

export const IMS_PROJECTS: Project[] = [
  {
    id: "proj-01",
    name: "OwnaFarm Mobile Ecosystem",
    code: "BLNK-OF-2026",
    client: "PT Owna Digital Indonesia",
    category: "Mobile App",
    status: "Development",
    health: "On Track",
    progress: 74,
    budget: "Rp 185.000.000",
    spent: "Rp 135.000.000",
    deadline: "28 Nov 2026",
    lead: "Pras Tio Rifki Wijaya",
    team: ["Pras Tio", "Nikolas G.", "Zahra C."],
    techStack: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
    description: "Aplikasi mobile marketplace agrikultur terintegrasi dengan IoT sensor dan payment gateway.",
  },
  {
    id: "proj-02",
    name: "Rive Protocol Smart Contract & Portal",
    code: "BLNK-RP-09",
    client: "Rive Labs Global",
    category: "Blockchain / Web3",
    status: "Code Review",
    health: "On Track",
    progress: 88,
    budget: "$24,500",
    spent: "$21,000",
    deadline: "10 Nov 2026",
    lead: "Harun Al Rasyid",
    team: ["Harun A.", "Lucas Vance", "Emma Wright"],
    techStack: ["Solidity", "Next.js", "Ethers.js", "TheGraph"],
    description: "Decentralized liquidity aggregator dengan gas optimization dan automated security audit.",
  },
  {
    id: "proj-03",
    name: "Bayarind Payment Gateway Multi-Tenancy",
    code: "BLNK-BYR-04",
    client: "PT Sprint Asia Technology",
    category: "AI & Integration",
    status: "Staging QA",
    health: "On Track",
    progress: 92,
    budget: "Rp 210.000.000",
    spent: "Rp 195.000.000",
    deadline: "05 Nov 2026",
    lead: "Nikolas Gibbons",
    team: ["Nikolas G.", "Oliver Scott", "Zahra C."],
    techStack: ["Go", "Kafka", "Cloudflare Workers", "Redis"],
    description: "High-throughput API gateway settlement engine dengan rate limiting 10,000 TPS.",
  },
  {
    id: "proj-04",
    name: "Unipasby Integrated Campus Cloud",
    code: "BLNK-UPB-01",
    client: "Universitas PGRI Adi Buana",
    category: "Web & Cloud",
    status: "Development",
    health: "At Risk",
    progress: 58,
    budget: "Rp 140.000.000",
    spent: "Rp 85.000.000",
    deadline: "15 Des 2026",
    lead: "Galang Chandro",
    team: ["Galang C.", "Mia Carter", "Emma W."],
    techStack: ["Next.js", "Docker", "Kubernetes", "MySQL"],
    description: "Sistem informasi akademik terpadu dan student portal dengan integrasi PDDIKTI.",
  },
  {
    id: "proj-05",
    name: "Creon Web 3D Showcase Portal",
    code: "BLNK-CRN-08",
    client: "Creon Media Studio",
    category: "Web & Cloud",
    status: "Deployed",
    health: "On Track",
    progress: 100,
    budget: "Rp 95.000.000",
    spent: "Rp 95.000.000",
    deadline: "01 Okt 2026",
    lead: "Pras Tio Rifki Wijaya",
    team: ["Pras Tio", "Zahra C."],
    techStack: ["Three.js", "Next.js 15", "Tailwind CSS"],
    description: "Interactive 3D WebGL agency portfolio dengan 60fps physics dan Cloudflare Edge delivery.",
  },
];

export const IMS_TEAM: InternalTeamMember[] = [
  {
    id: "mem-01",
    name: "Pras Tio Rifki Wijaya",
    role: "Founding Architect & Lead Engineer",
    department: "Executive",
    email: "prastio@blankon.tech",
    avatar: "https://www.blankon.tech/foto-prastio.jpg",
    availability: "Busy",
    activeTasks: 5,
    hoursThisWeek: 38,
    skills: ["System Architecture", "Next.js", "Cloudflare Edge", "Distributed DB"],
  },
  {
    id: "mem-02",
    name: "Harun Al Rasyid",
    role: "Chief Technology Officer / Cloud Lead",
    department: "Core Engineering",
    email: "harun@blankon.tech",
    avatar: "https://www.blankon.tech/foto-harun.jpg",
    availability: "Available",
    activeTasks: 3,
    hoursThisWeek: 34,
    skills: ["DevOps", "Kubernetes", "Smart Contracts", "Golang"],
  },
  {
    id: "mem-03",
    name: "Galang Arsandy Noverdan Putra",
    role: "Head of Project Delivery & Operations",
    department: "Core Engineering",
    email: "galang@blankon.tech",
    avatar: "https://www.blankon.tech/foto-galang.jpg",
    availability: "Busy",
    activeTasks: 6,
    hoursThisWeek: 40,
    skills: ["Sprint Planning", "Scrum Master", "Client Relations", "QA Strategy"],
  },
  {
    id: "mem-04",
    name: "Nikolas Gibbons",
    role: "Senior Backend Developer",
    department: "Core Engineering",
    email: "nikolas@blankon.tech",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80",
    availability: "Busy",
    activeTasks: 4,
    hoursThisWeek: 36,
    skills: ["PostgreSQL", "Kafka", "REST & gRPC", "Microservices"],
  },
  {
    id: "mem-05",
    name: "Zahra Christensen",
    role: "UI/UX & Frontend Specialist",
    department: "Mobile & Frontend",
    email: "zahra@blankon.tech",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&q=80",
    availability: "In Review",
    activeTasks: 3,
    hoursThisWeek: 32,
    skills: ["Design Systems", "Figma", "Tailwind CSS", "Motion Graphics"],
  },
  {
    id: "mem-06",
    name: "Lucas Vance",
    role: "Web3 & Protocol Engineer",
    department: "AI & Web3",
    email: "lucas@blankon.tech",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
    availability: "Available",
    activeTasks: 2,
    hoursThisWeek: 28,
    skills: ["Solidity", "Rust", "Zero Knowledge", "Foundry"],
  },
  {
    id: "mem-07",
    name: "Oliver Scott",
    role: "DevOps & Cloud Security",
    department: "Cloud & DevOps",
    email: "oliver@blankon.tech",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80",
    availability: "Available",
    activeTasks: 2,
    hoursThisWeek: 30,
    skills: ["Terraform", "Cloudflare Workers", "AWS", "CI/CD Actions"],
  },
];

export const IMS_CLOUDFLARE_SERVICES: CloudflareServiceStatus[] = [
  {
    service: "Repo Public User Site",
    type: "Pages",
    domainOrTarget: "www.blankon.tech/ (via blankon-public.pages.dev)",
    status: "Operational",
    uptime: "99.99%",
    latency: "14ms",
    requests24h: "142,800",
    lastDeployed: "Commit e9b21f (4h ago)",
  },
  {
    service: "Repo Internal IMS (This App)",
    type: "Pages",
    domainOrTarget: "www.blankon.tech/internal (via blankon-ims.pages.dev)",
    status: "Operational",
    uptime: "100.00%",
    latency: "11ms",
    requests24h: "8,450",
    lastDeployed: "Live v1.0.0",
  },
  {
    service: "Dual-Repo Gateway Worker",
    type: "Worker Gateway",
    domainOrTarget: "blankon-gateway-router (*.blankon.tech/*)",
    status: "Operational",
    uptime: "100.00%",
    latency: "4ms",
    requests24h: "151,250",
    lastDeployed: "Edge Activated",
  },
  {
    service: "Zero Trust Pre-Auth Guard",
    type: "Zero Trust Access",
    domainOrTarget: "www.blankon.tech/internal* (Corporate OTP & SSO)",
    status: "Operational",
    uptime: "100.00%",
    latency: "6ms",
    requests24h: "312 logins verified",
    lastDeployed: "Policy Active",
  },
  {
    service: "Zone Apex DNS & Universal SSL",
    type: "DNS / SSL",
    domainOrTarget: "blankon.tech (Managed DNSSEC)",
    status: "Operational",
    uptime: "100.00%",
    latency: "2ms",
    requests24h: "All DNS Synced",
    lastDeployed: "Automatic TLS 1.3",
  },
];

export const IMS_CLIENTS: ClientAccount[] = [
  {
    id: "cl-01",
    name: "PT Sprint Asia Technology",
    contactPerson: "Budi Santoso",
    email: "budi.s@sprintasia.net",
    activeContracts: 2,
    totalValue: "Rp 350.000.000",
    slaTier: "Enterprise 24/7",
    status: "Active",
  },
  {
    id: "cl-02",
    name: "Rive Labs Global",
    contactPerson: "Alexander K.",
    email: "alex@rivelabs.io",
    activeContracts: 1,
    totalValue: "$48,000",
    slaTier: "Priority",
    status: "Active",
  },
  {
    id: "cl-03",
    name: "PT Owna Digital Indonesia",
    contactPerson: "Maya Kartika",
    email: "maya@ownafarm.id",
    activeContracts: 2,
    totalValue: "Rp 240.000.000",
    slaTier: "Standard Business",
    status: "Active",
  },
  {
    id: "cl-04",
    name: "Universitas PGRI Adi Buana",
    contactPerson: "Dr. Hendrawan",
    email: "it@unipasby.ac.id",
    activeContracts: 1,
    totalValue: "Rp 140.000.000",
    slaTier: "Standard Business",
    status: "Active",
  },
];

export const IMS_ACTIVITIES: ActivityLog[] = [
  {
    id: "act-01",
    user: "Pras Tio",
    action: "Configured dual-repo routing gateway to Cloudflare Pages",
    target: "www.blankon.tech/internal",
    timestamp: "12 min ago",
    type: "deploy",
  },
  {
    id: "act-02",
    user: "Edge Worker Guard",
    action: "Blocked 14 unauthorized attempts outside @blankon.tech domain",
    target: "Zero Trust Security",
    timestamp: "45 min ago",
    type: "security",
  },
  {
    id: "act-03",
    user: "Harun Al Rasyid",
    action: "Merged PR #48: Gas audit refactor for Rive Protocol",
    target: "BLNK-RP-09",
    timestamp: "2 hours ago",
    type: "commit",
  },
  {
    id: "act-04",
    user: "Galang Chandro",
    action: "Milestone 3 approved & invoice sent to PT Sprint Asia",
    target: "Bayarind Multi-Tenancy",
    timestamp: "5 hours ago",
    type: "billing",
  },
  {
    id: "act-05",
    user: "Nikolas Gibbons",
    action: "Updated staging deployment on Cloudflare Pages preview",
    target: "BLNK-OF-2026",
    timestamp: "Yesterday",
    type: "project",
  },
];
