/** Source's navigation: by what people do, whichever product is behind it. */
export const SECTIONS = [
  {
    id: "dashboard",
    label: "Dashboard",
    pages: ["General", "Marketing", "Security"],
    extra: { icon: "filter", label: "Customise the dashboard", page: "General" },
  },
  {
    id: "ai",
    label: "AI",
    pages: ["Chats", "Projects", "Activity", "Context", "Users"],
    extra: { icon: "edit", label: "New chat", page: "Chats", boxed: true },
  },
  { id: "sites", label: "Sites" },
  {
    id: "assets",
    label: "Digital assets",
    pages: ["Assets", "Insights", "Portals", "Entries", "Templates", "Workflow", "Admin"],
  },
  { id: "codebases", label: "Codebases" },
  { id: "insights", label: "Insights and actions" },
  {
    id: "integrations",
    label: "Integrations",
    pages: ["Marketplace", "Project Management", "Analytics"],
  },
  {
    id: "administration",
    label: "Administration",
    pages: ["Overview", "Users and teams", "Compliance", "Security and CDN", "Subscription"],
  },
];

export const findSection = id => SECTIONS.find(section => section.id === id);

/** Where a section takes you first. */
export const landing = id => findSection(id).pages?.[0] ?? null;

export const ORGANISATIONS = [
  "The Signal",
  "Technology Publications",
  "Publication Group",
  "Market Publications",
  "Frontier Publications",
];

/**
 * Where each row sits when the section `open` has its pages showing underneath, in design pixels.
 * Rows are moved there rather than laid out, so everything glides.
 */
export function stack(open, { row = 40, gap = 4, sub = 32, pad = 4 } = {}) {
  const rows = {};
  let y = 0;
  for (const { id, pages } of SECTIONS) {
    const inside = pages ? pages.length * (sub + gap) - gap + 2 * pad : 0;
    rows[id] = { y, inside };
    y += row + gap + (id === open ? inside : 0);
  }
  return { rows, height: y - gap };
}
