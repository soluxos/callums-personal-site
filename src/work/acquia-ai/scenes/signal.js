/*
 * The Signal, the made-up company in the product's own sample data. Its projects, people, sources and
 * conversations are the prototype's, with some of the longer lines trimmed.
 */

export const PROJECTS = [
  {
    name: "Signal Relaunch",
    about: "Signal UK homepage relaunch: new brand, new campaign.",
    counts: ["35 chats", "3 context groups"],
    members: ["Wendy Cho", "Dana Okoro", "Priya Nair"],
  },
  {
    name: "Signal BAU",
    about: "Business-as-usual maintenance and publishing for Signal UK.",
    counts: ["31 chats", "2 context groups"],
    members: ["Dana Okoro", "Wendy Cho"],
  },
  {
    name: "Signal DAM Ops",
    about: "Digital asset management for Signal’s shared brand library.",
    counts: ["33 chats", "1 context group"],
    members: ["Dana Okoro", "Victor Lindqvist", "Wendy Cho"],
  },
  {
    name: "Signal Platform",
    about: "Signal UK site operations and the publications codebase.",
    counts: ["38 chats", "1 context group"],
    members: ["Priya Nair", "Wendy Cho", "Dana Okoro", "Adrian Kohl"],
    more: 1,
  },
];
export const NAMES = PROJECTS.map(({ name }) => name);

export const PUBLISH = {
  title: "Publish",
  icon: "publish",
  body: "The new site page is ready. To publish it, requires your approval:",
  resource: { label: "Page", value: "signaluk.example/summer-campaign", icon: "file" },
  note: "Publishing makes this page public straight away.",
  confirm: "Approve",
  reject: "Reject",
  approved: {
    title: "Page published",
    said: "Approve.",
    text: "Published. The Summer Campaign page is live on Signal UK.",
    entry: { action: "publish", target: "Signal UK" },
  },
  rejected: {
    title: "Publishing cancelled",
    said: "Reject.",
    text: "Left as a draft. Nothing has been published.",
  },
};

const STAGING = { label: "Source Site", value: "staging.signaluk.example", icon: "globe" };
const KEPT = {
  title: "Deletion cancelled",
  said: "Cancel.",
  text: "Nothing has been deleted. Signal UK Staging is untouched.",
};

/** Deleting a site asks twice: once about the plan, once about the thing itself. */
export const DELETE_SITE = {
  title: "Delete Site",
  icon: "trash",
  danger: true,
  body: "I located the website you wish to remove. This action is irreversible. I will require your explicit approval.",
  resource: STAGING,
  note: "Are you sure you want to do this?",
  confirm: "Delete site",
  reject: "Cancel",
  approved: {
    title: "Site deleted",
    said: "Yes, delete that site.",
    text: "Done. Signal UK Staging has been removed, along with its environment.",
    entry: { action: "delete", target: "Signal UK Staging" },
  },
  rejected: KEPT,
};
const PLAN_DELETE = {
  title: "Approval required",
  icon: "warning",
  danger: true,
  body: "You are asking me to delete a site. This is a permanent action and it cannot be undone.",
  resource: STAGING,
  note: "You will get a second confirmation before anything is actually deleted.",
  confirm: "Yes, plan this",
  reject: "Cancel",
  approved: {
    title: "Intent confirmed",
    said: "Yes, plan this.",
    text: "I located the site you want removed. I need your explicit approval before I run it.",
    next: DELETE_SITE,
  },
  rejected: KEPT,
};

const PUBLISH_PAGE = {
  id: "publish",
  label: "Publish the campaign page",
  said: "Publish the new campaign page on Signal UK.",
  words: /publish|live|launch|campaign page/,
};

/**
 * What each project can be asked. The same request can be answered differently by two of them.
 *
 * words     what to look for in something a visitor types
 * card      the record it leaves
 * request   the approval it needs first
 * entry     the line it adds to the activity log
 * suggests  a project that could do it instead
 */
export const PROMPTS = {
  "Signal Relaunch": [
    {
      ...PUBLISH_PAGE,
      seconds: 13,
      text: "Signal Relaunch doesn’t have publish permission for Signal UK. Grant it on the project’s Agent access page, or use a project that has it, like Signal BAU.",
      card: { verb: "publish", target: "Signal UK", status: "declined" },
      entry: { action: "agent declined", target: "Signal UK" },
      suggests: "Signal BAU",
    },
    {
      id: "summary",
      label: "Summarize the brief",
      said: "Summarize the relaunch campaign brief for the standup.",
      words: /summar|brief|standup/,
      seconds: 18,
      sources: [
        ["Brand Guidelines.pdf"],
        ["Relaunch campaign brief", "link"],
        ["Launch content calendar.xlsx"],
      ],
      text: "Three things matter this sprint: the gold accent replaces the old blue everywhere, the hero goes conversational (no corporate voice), and launch is gated on the accessibility pass.",
    },
    {
      id: "headlines",
      label: "Draft headlines",
      said: "Draft three hero headline options for the new homepage.",
      words: /draft|headline|hero|copy|write/,
      seconds: 18,
      sources: [["Brand Guidelines.pdf"]],
      text: "Three options are staged as drafts on the homepage hero. My pick is the second: plain, confident, no “leverage” in sight.",
      card: { verb: "edit", target: "Signal UK", status: "executed" },
      entry: { action: "edit", target: "Signal UK" },
    },
  ],
  "Signal BAU": [
    {
      ...PUBLISH_PAGE,
      seconds: 20,
      sources: [["Accessibility Policy"], ["Regulated claims.md"]],
      text: "The new site page is ready. Publishing puts it in front of visitors, so it needs your approval first.",
      request: PUBLISH,
    },
    {
      id: "typos",
      label: "Fix the pricing typos",
      said: "There are a couple of typos on the Signal UK pricing page. Fix them.",
      words: /typo|pricing|spelling|fix/,
      seconds: 9,
      text: "Updated Signal UK. Both typos on the pricing page are corrected.",
      card: { verb: "edit", target: "Signal UK", status: "executed" },
      entry: { action: "edit", target: "Signal UK" },
    },
  ],
  "Signal DAM Ops": [
    {
      id: "alt",
      label: "Add alt text to the Q3 images",
      said: "Add descriptive alt text to the eight new Q3 campaign images in Brand Assets.",
      words: /alt|image|accessib/,
      seconds: 14,
      sources: [["Accessibility Policy"]],
      text: "Updated Brand Assets. All eight Q3 images now carry descriptive alt text, per the accessibility policy in your org’s context.",
      card: { verb: "edit", target: "Brand Assets", status: "executed" },
      entry: { action: "edit", target: "Brand Assets" },
    },
    {
      id: "logos",
      label: "Delete the outdated logos",
      said: "Delete the outdated logo files from Brand Assets.",
      words: /delete|remove|logo/,
      seconds: 6,
      text: "Signal DAM Ops doesn’t have delete permission for Brand Assets. Grant it on the project’s Agent access page.",
      card: { verb: "delete", target: "Brand Assets", status: "declined" },
      entry: { action: "agent declined", target: "Brand Assets" },
    },
  ],
  "Signal Platform": [
    {
      id: "staging",
      label: "Delete the old staging site",
      said: "Delete the old staging site, we don’t need it anymore.",
      words: /delete|remove|staging/,
      seconds: 8,
      text: "Before I plan anything, I need you to confirm what you’re asking for.",
      request: PLAN_DELETE,
    },
    {
      id: "footer",
      label: "Fix the footer links",
      said: "Fix the broken footer links on Signal UK.",
      words: /footer|link|broken|fix/,
      seconds: 11,
      text: "Updated Signal UK. The four dead footer links now point at the right pages.",
      card: { verb: "edit", target: "Signal UK", status: "executed" },
      entry: { action: "edit", target: "Signal UK" },
    },
  ],
};

/** The activity log as it stood before anyone arrived, newest first. */
export const HISTORY = [
  ["Wendy Cho", "edit", "Signal UK", "Signal Relaunch", "1h ago"],
  ["Wendy Cho", "publish", "Signal UK", "Signal BAU", "3h ago"],
  ["Wendy Cho", "delete", "Signal UK", "Signal Platform", "5h ago"],
  ["Wendy Cho", "edit", "Brand Assets", "Signal DAM Ops", "7h ago"],
  ["Victor Lindqvist", "agent declined", "Brand Assets", "Signal DAM Ops", "12h ago"],
  ["Dana Okoro", "publish", "Signal UK Staging", "Signal Platform", "1d ago"],
  ["Wendy Cho", "agent declined", "Signal UK", "Signal Relaunch", "1d ago"],
  ["Wendy Cho", "edit", "Signal UK", "Signal Platform", "2d ago"],
  ["Wendy Cho", "edit", "Signal UK", "Signal BAU", "3d ago"],
  ["Victor Lindqvist", "edit", "Brand Assets", "Signal DAM Ops", "4d ago"],
  ["Wendy Cho", "publish", "Signal UK Staging", "Signal Platform", "5d ago"],
].map(([person, action, target, project, time]) => ({ person, action, target, project, time }));
