export type ProjectStatus = "On track" | "Needs attention" | "Recently handed over";

export interface HandoverProject {
  id: string;
  name: string;
  description: string;
  lead: string;
  updated: string;
  status: ProjectStatus;
  progress: number;
  initials: string;
  color: "blue" | "lavender" | "mint" | "rose";
  nextStep: string;
  files: string[];
}

export const handoverProjects: HandoverProject[] = [
  {
    id: "atlas",
    name: "Atlas design system",
    description: "Component library, accessibility standards and release workflow.",
    lead: "Maya Chen",
    updated: "Today, 10:42 AM",
    status: "Recently handed over",
    progress: 68,
    initials: "AD",
    color: "blue",
    nextStep: "Review the open accessibility audit and component release checklist.",
    files: ["Component release checklist", "Accessibility audit", "Design tokens guide"],
  },
  {
    id: "northstar",
    name: "Northstar analytics",
    description: "Product analytics migration, event taxonomy and reporting handover.",
    lead: "Jordan Lee",
    updated: "Yesterday, 4:18 PM",
    status: "Needs attention",
    progress: 42,
    initials: "NA",
    color: "lavender",
    nextStep: "Confirm the event mapping before the next warehouse sync.",
    files: ["Event taxonomy v2", "Warehouse sync notes", "Dashboard owners"],
  },
  {
    id: "meridian",
    name: "Meridian launch",
    description: "Launch coordination, partner readiness and go-to-market decisions.",
    lead: "Avery Brooks",
    updated: "Nov 10, 2026",
    status: "On track",
    progress: 84,
    initials: "ML",
    color: "mint",
    nextStep: "Check partner readiness notes before the launch review.",
    files: ["Launch decision log", "Partner readiness", "Go-to-market timeline"],
  },
];

export const handoverTasks = [
  { id: "atlas-quiz", title: "Complete Atlas onboarding quiz", project: "Atlas design system", when: "Due today", tone: "urgent" },
  { id: "northstar-review", title: "Review event mapping decisions", project: "Northstar analytics", when: "Due tomorrow", tone: "normal" },
  { id: "meridian-notes", title: "Read partner readiness notes", project: "Meridian launch", when: "Nov 14", tone: "normal" },
];

export const projectById = (id: string) => handoverProjects.find((project) => project.id === id);