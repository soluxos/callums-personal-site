"use client";

import { useState } from "react";
import { picture } from "@/components/Stage/picture";
import {
  AskBar,
  AssetCard,
  Button,
  InfoCard,
  InsightCard,
  LevelFilter,
  MetricCard,
  Rows,
  SiteCard,
} from "../ui";
import styles from "./pages.module.css";
import { SITES, SiteCover, Space } from "./Signal";

/*
 * What each part of the prototype holds, cut down to its first few things. Names, numbers and words
 * are the prototype's own sample data.
 */

const metrics = (title, note, ...rows) => ({ kind: "metrics", title, note, metrics: rows });
const info = (mark, title, text, facts, rest) => ({
  kind: "info",
  mark,
  title,
  text,
  facts,
  ...rest,
});
const rows = (...items) => ({
  kind: "rows",
  rows: items.map(([title, text, end, person]) => ({ title, text, end, person })),
});
const asset = (name, picture, tag, crop) => ({ kind: "asset", name, picture, tag, crop });

export const TRAFFIC = metrics(
  "Traffic analytics",
  "4 sites need attention",
  ["Engagement rate", "64%", "+4.8% WoW"],
  ["Pageviews", "1.4M", "+18% WoW"],
  ["Bounce rate", "42%", "-2% WoW", "good"]
);
export const SEO = metrics(
  "SEO performance",
  "3 sites need attention",
  ["SEO visibility index", "142,500", "+12% WoW"],
  ["SEO compliance", "71%", "+2% WoW"],
  ["High-priority issues", "14"]
);
export const AEO = metrics(
  "AEO performance",
  "3 sites need attention",
  ["Brand mentions", "1,284", "-8% WoW", "bad"],
  ["Site citations", "847", "+95% WoW"],
  ["Sentiment score", "7.4", "+5% WoW"]
);

export const COMET = {
  kind: "insight",
  level: "Opportunity",
  affects: "The Signal UK",
  title: "A 756% traffic surge on Comet 12P that AI answers aren’t capturing",
};
export const INSIGHTS = [
  {
    kind: "insight",
    level: "Critical",
    affects: "The Signal Germany",
    title: "Analytics data unreliable and non-compliant since the consent gap opened",
  },
  {
    kind: "insight",
    level: "Critical",
    affects: "5 sites",
    title: "5 sites down from a single origin failure",
  },
  COMET,
  {
    kind: "insight",
    level: "Needs attention",
    affects: "The Signal France",
    title: "12 new articles invisible in social shares",
  },
];

const PAGES = {
  dashboard: {
    General: {
      welcome: true,
      title: "Performance across all sites",
      tiles: [TRAFFIC, SEO, AEO, COMET, ...INSIGHTS.slice(0, 2)],
    },
    Marketing: {
      title: "Marketing dashboard",
      text: "Traffic and visibility across sites",
      tiles: [TRAFFIC, AEO, SEO, COMET, INSIGHTS[3]],
    },
    Security: {
      title: "Security Metrics",
      text: "Overview into your blocked threats based on your WAF rules.",
      tiles: [
        metrics(
          "Blocked traffic",
          null,
          ["Threats Mitigated", "150K"],
          ["Estimated Bandwidth Saved", "450 GB"]
        ),
        metrics(
          "WAF Response Overview",
          null,
          ["Rate Limiting", "90k"],
          ["Custom WAF", "20k"],
          ["OWASP", "20k"]
        ),
        metrics("Managed", null, ["IP Blocking", "10k"], ["Acquia Managed Rule", "10k"]),
        INSIGHTS[1],
      ],
    },
  },
  ai: {
    Chats: {
      title: "Chats",
      text: "Your chats, across every project.",
      action: "New chat",
      tiles: [
        rows(
          ["Draft hero copy for the relaunch", "Signal Relaunch", "59m"],
          ["Delete the old staging site", "Signal Platform", "1h"],
          ["Publish Signal UK", "Signal BAU", "2h"],
          ["Publish the new campaign page", "Signal Relaunch", "3h"],
          ["Add alt text to the Q3 assets", "Signal DAM Ops", "7h"]
        ),
      ],
    },
    Projects: {
      title: "Projects",
      text: "Shared workspaces for working with Acquia AI.",
      action: "New project",
      tiles: [
        info("work", "Signal Relaunch", "Signal UK homepage relaunch: new brand, new campaign.", [
          "35 chats",
          "2 resources",
        ]),
        info("work", "Signal BAU", "Business-as-usual maintenance and publishing for Signal UK.", [
          "31 chats",
          "1 resource",
        ]),
        info(
          "work",
          "Signal DAM Ops",
          "Digital asset management for Signal’s shared brand library.",
          ["33 chats", "1 resource"]
        ),
        info(
          "work",
          "Signal Platform",
          "Signal UK site operations and the publications codebase.",
          ["38 chats", "3 resources"]
        ),
      ],
    },
    Activity: {
      title: "Activity",
      text: "Org-wide AI activity.",
      tiles: [
        rows(
          ["Wendy Cho · edit", "Signal UK, in Signal Relaunch", "1h", true],
          ["Wendy Cho · publish", "Signal UK, in Signal BAU", "2h", true],
          ["Wendy Cho · delete", "Signal UK, in Signal Platform", "5h", true],
          ["Wendy Cho · edit", "Brand Assets, in Signal DAM Ops", "6h", true]
        ),
      ],
    },
    Context: {
      title: "Context",
      text: "Knowledge the AI reads, applied to the projects that need it.",
      action: "New context group",
      tiles: [
        info("book", "Org baseline", "Applies to every project.", ["2 items", "All projects"]),
        info("book", "Brand Guidelines", "Voice, tone, and visual identity rules.", [
          "3 items",
          "1 project",
        ]),
        info("book", "Compliance", "Regulatory and legal constraints.", ["2 items", "2 projects"]),
      ],
    },
    Users: {
      title: "Users",
      text: "Everyone in the organization, and what they can reach in Acquia AI.",
      action: "Invite users",
      tiles: [
        rows(
          ["Priya Nair", "Acquia AI admin", "", true],
          ["Adrian Kohl", "Member · Signal Platform", "", true],
          ["Wendy Cho", "Acquia AI admin", "", true],
          ["Victor Lindqvist", "Member · Signal DAM Ops, Signal Platform", "", true],
          ["Nadia Farouk", "No project access", "", true]
        ),
      ],
    },
  },
  sites: {
    title: "Sites",
    text: "Access your sites and monitor their health and performance",
    action: "New site",
    tiles: Object.keys(SITES).map(site => ({ kind: "site", site })),
  },
  assets: {
    Assets: {
      title: "Assets",
      text: "284 results",
      tiles: [
        asset("space-nebula-1.png", "nebula", "On sites", { zoom: 1.5, position: "20% 60%" }),
        asset("lunar-surface.jpg", "moon", null, { zoom: 1.2, position: "50% 90%" }),
        asset("space-telescope.jpg", "galaxy", "On sites"),
        asset("lunar-tide.png", "eclipse"),
        asset("space-ai.jpg", "saturn", "On sites", { position: "80% 50%" }),
        asset("space-nebula-2.png", "nebula", null, { zoom: 2, position: "96% 10%" }),
        asset("space-nebula-3.png", "nebula", null, { zoom: 2.2, position: "50% 100%" }),
        asset("space-nebula-4.png", "galaxy", null, { zoom: 2.4, position: "46% 52%", flip: true }),
      ],
    },
    Insights: {
      title: "Asset Insights",
      text: "Digital asset usage",
      tiles: [
        metrics(
          "Images",
          null,
          ["Number of assets", "2,480", "+6%"],
          ["Expiring asset warnings", "60"]
        ),
        metrics("Videos", null, ["Number of assets", "360", "+12%"], ["Video plays", "124,800"]),
        metrics("PDFs", null, ["Number of assets", "540", "+9%"], ["Downloads", "89,120"]),
      ],
    },
    Portals: {
      title: "Portals",
      text: "Branded distribution hubs that curate and share assets with specific audiences.",
      action: "Create portal",
      tiles: [
        info("folder", "Spring 2026 Press Kit", null, ["128 assets", "3.4k views"], {
          tag: "Brand",
        }),
        info("folder", "Partner Asset Hub", null, ["342 assets", "1.9k views"], {
          tag: "Standard",
        }),
        info("folder", "Product Video Library", null, ["76 assets", "8.1k views"], {
          tag: "Video",
        }),
        info("folder", "Retail Channel Portal", null, ["512 assets", "5.2k views"], {
          tag: "Channel",
        }),
      ],
    },
    Entries: {
      title: "Entries",
      text: "Structured product records for channel distribution.",
      action: "New entry",
      tiles: [
        info("assets", "Trailhead Insulated Jacket", null, ["8 variants", "24 assets"]),
        info("assets", "Summit 45L Backpack", null, ["3 variants", "16 assets"]),
        info("assets", "Orbit Trail Runner", null, null, { tag: "Footwear" }),
        info("assets", "Nebula Down Vest", null, null, { tag: "Apparel" }),
      ],
    },
    Templates: {
      title: "Templates",
      text: "Create on-brand, personalized content from reusable templates.",
      action: "New template",
      tiles: [
        info("description", "Product One-Pager", null, ["340 generated"], { tag: "InDesign" }),
        info("description", "Social Story: Promo", null, ["1.2k generated"], { tag: "HTML5" }),
        info("description", "Email Header Banner", null, ["880 generated"], { tag: "HTML5" }),
        info("description", "Trade Show Poster", null, ["120 generated"], { tag: "InDesign" }),
      ],
    },
    Workflow: {
      title: "Workflow",
      text: "Route proofs through review and approval before assets go live.",
      action: "New proof",
      tiles: [
        ["Spring Campaign Hero", "In review", "blue", "mars", { position: "85% 40%" }],
        ["Homepage Banner v3", "Changes requested", "amber", "earth"],
        ["Trade Show Poster", "Approved", "green", "eclipse"],
        ["Product Launch Video", "In review", "blue", "saturn", { position: "80% 50%" }],
        ["Email Newsletter Header", "Changes requested", "amber", "comet"],
        ["Social Promo: UK", "Approved", "green", "jupiter"],
      ].map(([name, tag, tone, picture, crop]) => ({
        kind: "asset",
        name,
        tag,
        tone,
        picture,
        crop,
      })),
    },
    Admin: {
      title: "Admin",
      text: "Configure your DAM and act on outstanding user and asset tasks.",
      tiles: [
        "Global Settings",
        "Permission Settings",
        "User Settings",
        "Search Settings",
        "Upload Settings",
        "Order Settings",
      ].map(title => info("administration", title)),
    },
  },
  codebases: {
    title: "Codebases",
    tiles: [
      ["Signal publications codebase", "6 sites", "3 environments"],
      ["Signal intranet codebase", "1 site", "3 environments"],
      ["Signal merchandise shop codebase", "1 site", "2 environments"],
      ["Signal order management codebase", "1 site", "2 environments"],
      ["Signal finance and investors codebase", "2 sites", "3 environments"],
    ].map(([title, ...facts]) => info("codebases", title, null, facts, { action: "Overview" })),
  },
  insights: {
    title: "Insights and actions",
    text: "Insights, issues and opportunities across your platform.",
    levels: true,
    tiles: INSIGHTS,
  },
  integrations: {
    Marketplace: {
      title: "Solutions Marketplace",
      text: "Connect third-party tools and services",
      tiles: [
        info(null, "Wrike", "Enterprise work management.", ["1,247 tasks"], {
          letter: "W",
          tag: "Connected",
          tone: "green",
        }),
        info(null, "Asana", "Organize, track, and manage team work.", ["504 tasks"], {
          letter: "A",
          tag: "Connected",
          tone: "green",
        }),
        info(null, "Monday.com", null, null, { letter: "M", tag: "Available" }),
        info(null, "Jira", null, null, { letter: "J", tag: "Available" }),
      ],
    },
    "Project Management": {
      title: "Project Management",
      text: "Unified view of synced tasks and projects from Wrike and Asana",
      tiles: [
        metrics(
          "Tasks",
          null,
          ["Total synced tasks", "1,247", "+86 this week"],
          ["Active projects", "24"]
        ),
        metrics("Pace", null, ["On-track rate", "78%", "+5%"], ["Avg. completion time", "4.2d"]),
      ],
    },
    Analytics: {
      title: "Analytics",
      text: "Unified analytics dashboard",
      tiles: [
        metrics(
          "Visitors",
          null,
          ["Total sessions", "3.8M", "+22%"],
          ["Unique visitors", "1.2M", "+15%"]
        ),
        metrics(
          "Engagement",
          null,
          ["Avg. session duration", "4:18"],
          ["Conversion rate", "3.4%", "+0.6%"]
        ),
        ...["Google Analytics", "PostHog", "Piwik Pro"].map(title =>
          info(null, title, null, null, { letter: title[0], tag: "Connected", tone: "green" })
        ),
      ],
    },
  },
  administration: {
    Overview: {
      title: "Administration",
      text: "Manage users, compliance, security and CDN, and your subscription.",
      tiles: [
        info(
          "users",
          "Users, Teams and Roles",
          "Manage the people in your organization, group them into teams, and control what they can do."
        ),
        info(
          "governance",
          "Compliance settings",
          "Define organization-wide policies, configure scans, and review compliance reports."
        ),
        info(
          "sites",
          "Security and delivery",
          "Manage domains, certificates, and the security and delivery rules that protect your sites."
        ),
      ],
    },
    "Users and teams": {
      title: "Users",
      text: "Manage team members and their product access",
      action: "Invite user",
      tiles: [
        rows(
          ["Priya Nair", "Admin", "All products", true],
          ["Adrian Kohl", "Member", "Dashboard, Acquia AI, Sites", true],
          ["Wendy Cho", "Admin", "All products", true],
          ["Dana Okoro", "Member", "Dashboard, Acquia AI, Sites", true],
          ["Victor Lindqvist", "Member", "Dashboard, Acquia AI", true]
        ),
      ],
    },
    Compliance: {
      title: "Global policies",
      text: "Define and enforce organization-wide compliance policies.",
      tiles: [
        info("accessibility", "Accessibility"),
        info("aeo", "SEO"),
        info("spellcheck", "Content quality"),
      ],
    },
    "Security and CDN": {
      title: "Domain configuration",
      text: "Manage domains, certificates, and CDN settings.",
      tiles: ["www.signal.co.uk", "www.signal.com", "www.signal.fr", "www.signal.de"].map(title =>
        info("globe", title)
      ),
    },
    Subscription: {
      title: "Subscription",
      text: "View and manage your subscription plan",
      tiles: ["Sites", "Digital assets", "Web governance", "Security and delivery"].map(
        (title, index) => info(["sites", "assets", "governance", "cloud"][index], title)
      ),
    },
  },
};

export const findPage = (section, page) => (page ? PAGES[section][page] : PAGES[section]);

function Tile({ kind, site, picture, crop, starred, onStar, onFix, onDismiss, ...rest }) {
  switch (kind) {
    case "site":
      return (
        <SiteCard
          {...SITES[site]}
          cover={<SiteCover site={site} width={420} />}
          starred={starred}
          onStar={onStar}
        />
      );
    case "asset":
      return (
        <AssetCard
          {...rest}
          meta={rest.meta ?? rest.name.split(".")[1]?.toUpperCase()}
          picture={<Space name={picture} width={400} {...crop} />}
        />
      );
    case "metrics":
      return <MetricCard {...rest} />;
    case "insight":
      return <InsightCard {...rest} onFix={onFix} onDismiss={onDismiss} />;
    case "rows":
      return <Rows {...rest} />;
    default:
      return <InfoCard {...rest} />;
  }
}

export const PROJECTS = ["Signal Relaunch", "Signal BAU", "Signal DAM Ops", "Signal Platform"];

/** The dashboard starts by asking what you came to do. */
function Welcome() {
  const [value, setValue] = useState("");
  const [project, setProject] = useState(PROJECTS[0]);
  return (
    <div className={styles.welcome} data-flip="welcome">
      <h3>
        Welcome back, <b>Sam</b>
      </h3>
      <p>What would you like Acquia AI to help with today?</p>
      <AskBar
        value={value}
        project={project}
        projects={PROJECTS}
        onProject={setProject}
        onChange={setValue}
      />
    </div>
  );
}

/**
 * One page of the prototype. Tiles keep their width, so a wider window simply fits more across.
 * `onMove` is called just before anything in it changes place.
 */
export function Page({ section, page, onGo, onMove }) {
  const { welcome, title, text, action, levels, tiles } = findPage(section, page);
  const [level, setLevel] = useState("All");
  const [starred, setStarred] = useState(["uk"]);
  const [dismissed, setDismissed] = useState([]);
  const shown = tiles.filter(
    tile => !dismissed.includes(tile.title) && (level === "All" || tile.level === level)
  );

  return (
    <div className={styles.page}>
      {welcome ? <Welcome /> : null}
      <header data-flip="title">
        <div>
          <h3>{title}</h3>
          {text ? <p>{text}</p> : null}
        </div>
        {action ? (
          <Button icon="plus" size="small" {...picture}>
            {action}
          </Button>
        ) : null}
      </header>
      {levels ? (
        <div className={styles.tabs} data-flip="tabs">
          <LevelFilter
            active={level}
            onChange={next => {
              onMove?.();
              setLevel(next);
            }}
          />
        </div>
      ) : null}
      {shown.map(tile => (
        <div
          key={tile.site ?? tile.name ?? tile.title ?? "rows"}
          className={styles.tile}
          data-kind={tile.kind}
          data-flip={tile.site ?? tile.name ?? tile.title ?? "rows"}
        >
          <Tile
            {...tile}
            onFix={onGo && (() => onGo("ai", "Chats"))}
            onDismiss={() => {
              onMove?.();
              setDismissed([...dismissed, tile.title]);
            }}
            starred={starred.includes(tile.site)}
            onStar={() =>
              setStarred(
                starred.includes(tile.site)
                  ? starred.filter(site => site !== tile.site)
                  : [...starred, tile.site]
              )
            }
          />
        </div>
      ))}
    </div>
  );
}
