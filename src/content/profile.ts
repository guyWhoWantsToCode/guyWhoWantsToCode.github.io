/**
 * Every piece of copy on the site lives here.
 * A link whose `href` is `null` renders dimmed and marked "unset".
 */

export interface Shot {
  /** File in public/projects. Width and height set the collage proportions and reserve space. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Project {
  /** Used as the React key and as an anchor id. */
  slug: string;
  title: string;
  /** One or two sentences: what it is and what problem it solves. */
  summary: string;
  /** Short facts printed as code comments: how it runs, how it was made. */
  notes?: string[];
  stack: string[];
  year: string;
  links?: { label: string; href: string }[];
  /** The collage, row by row. Every image in a row is shown at the same height, uncropped. */
  shots: Shot[][];
}

export interface Tool {
  name: string;
  /** Optional self-rating, shown beside the name. */
  level?: "beginner" | "intermediate" | "advanced";
}

export interface ToolGroup {
  label: string;
  items: Tool[];
}

export interface HackathonYear {
  year: string;
  events: string[];
}

export interface ProfileLink {
  /** Rendered man-page style, e.g. `github(1)`. */
  name: string;
  section: number;
  href: string | null;
}

export interface Profile {
  name: string;
  /** Lowercase command name used in the man-page header and synopsis. */
  handle: string;
  role: string;
  /** Flags shown in the SYNOPSIS line. */
  synopsisFlags: string[];
  synopsisArg: string;
  description: string[];
  facts: { key: string; value: string }[];
  toolkit: ToolGroup[];
  /** Newest first. */
  hackathons: HackathonYear[];
  links: ProfileLink[];
  version: string;
}

export const profile: Profile = {
  name: "Abhyuday Singh",
  handle: "abhyuday",
  role: "computer science student",
  synopsisFlags: ["--build", "--break", "--fix", "--ship"],
  synopsisArg: "idea",
  description: [
    "I’m a Computer Science student at UTSA, and I love AI and Machine Learning. I’m strongest in backend development and AI-assisted coding.",
    "I’m currently looking for unpaid research opportunities. This page is laid out like a Unix manual page; my contact links are under SEE ALSO.",
  ],
  facts: [
    { key: "school", value: "The University of Texas at San Antonio" },
    { key: "degree", value: "B.S. in Computer Science" },
    { key: "class of", value: "2029" },
    { key: "interests", value: "AI / ML" },
    { key: "seeking", value: "Research opportunities (unpaid)" },
  ],
  toolkit: [
    {
      label: "languages",
      items: [
        { name: "Python", level: "intermediate" },
        { name: "Java", level: "intermediate" },
        { name: "C", level: "intermediate" },
        { name: "JavaScript", level: "beginner" },
        { name: "TypeScript", level: "beginner" },
        { name: "SQL", level: "beginner" },
      ],
    },
    {
      label: "frameworks",
      items: [
        { name: "FastAPI" },
        { name: "React" },
        { name: "Next.js" },
        { name: "Tailwind CSS" },
        { name: "Streamlit" },
      ],
    },
    {
      label: "data & tools",
      items: [
        { name: "PostgreSQL" },
        { name: "Supabase" },
        { name: "Git & GitHub" },
        { name: "pytest" },
        { name: "OpenAI & Gemini APIs" },
      ],
    },
  ],
  hackathons: [
    { year: "2026", events: ["RowdyHacks", "CodeRED"] },
    { year: "2025", events: ["RowdyHacks"] },
  ],
  links: [
    { name: "github", section: 1, href: "https://github.com/guyWhoWantsToCode" },
    { name: "linkedin", section: 1, href: "https://www.linkedin.com/in/abhyudaysingh7/" },
    { name: "mail", section: 1, href: "mailto:sabhyuday14@gmail.com" },
    // Served from public/resume.pdf; replace that file to update it.
    { name: "resume", section: 7, href: "./resume.pdf" },
  ],
  version: "0.1.0",
};

/** Shown in this order. */
export const projects: Project[] = [
  {
    slug: "f1-telemetry-coach",
    title: "F1 Telemetry Coach",
    summary:
      "Records live UDP telemetry from the F1 25 game, then lines laps up by track distance to show where time was gained or lost, down to 50-meter sections. Race Mode adds race pace and tire degradation.",
    notes: ["Runs locally on my PC", "Made with the assistance of Claude Code"],
    stack: ["Python", "FastAPI", "React", "TypeScript", "uPlot"],
    year: "2026",
    links: [
      { label: "Source on GitHub", href: "https://github.com/guyWhoWantsToCode/f1-telemetry-coach" },
    ],
    shots: [
      [
        {
          src: "./projects/f1-telemetry-coach.webp",
          width: 1920,
          height: 1003,
          alt: "Two laps compared: speed, time delta and throttle charts beside a track map colored by time gained and lost.",
          caption: "Two of my laps at Interlagos, 0.531 s apart",
        },
      ],
      [
        {
          src: "./projects/f1-race-mode.webp",
          width: 1440,
          height: 900,
          alt: "Race Mode for a race at Suzuka: results summary, lap times split into three tire stints, and position per lap.",
          caption: "Race Mode: pace per stint at Suzuka",
        },
        {
          src: "./projects/f1-recorded-laps.webp",
          width: 1440,
          height: 900,
          alt: "The list of recorded laps at Interlagos, with two laps picked for comparison.",
          caption: "Picking two recorded laps to compare",
        },
      ],
    ],
  },
  {
    slug: "doodle-blind",
    title: "Doodle Blind",
    summary:
      "A party drawing game for one TV and a room full of phones. The Artist draws blindfolded while the Guesser describes a secret word, and every stroke streams to the TV over WebSockets. The audience votes on the result, or a shape-matching algorithm scores it.",
    notes: ["Runs locally: one computer hosts, everyone joins over Wi-Fi", "Made with the assistance of Claude Code"],
    stack: ["Python", "FastAPI", "WebSockets", "React", "TypeScript"],
    year: "2026",
    shots: [
      [
        {
          src: "./projects/doodle-blind-tv.webp",
          width: 1600,
          height: 900,
          alt: "The TV screen mid-round: four players listed beside a live, wobbly drawing of a bicycle.",
          caption: "The TV mid-round, from a demo game",
        },
        {
          src: "./projects/doodle-blind-phone.webp",
          width: 780,
          height: 1120,
          alt: "An audience phone asking for a score from 1 to 10, with 8 selected.",
          caption: "Voting on a phone",
        },
      ],
      [
        {
          src: "./projects/doodle-blind-tablet.webp",
          width: 1440,
          height: 1001,
          alt: "The Artist’s tablet: a drawing canvas with color and brush tools, and the secret word hidden.",
          caption: "The Artist’s tablet, word hidden",
        },
        {
          src: "./projects/doodle-blind-rules.webp",
          width: 1440,
          height: 810,
          alt: "The TV before a round: the rules, the points table and a QR code for joining.",
          caption: "Rules and QR code to join",
        },
      ],
    ],
  },
  {
    slug: "pdf-cleaner",
    title: "PDF Cleaner",
    summary:
      "An open-source Windows tool on GitHub for clearing out old PDFs. It shows every PDF in a folder one at a time to keep, skip or delete, and finds exact duplicates by comparing file contents. Deleted files go to the Recycle Bin.",
    notes: ["Open source on GitHub, MIT license", "Runs locally: no uploads", "Made with the assistance of Claude Code"],
    stack: ["Python", "JavaScript", "HTML", "CSS", "PyInstaller"],
    year: "2026",
    links: [
      { label: "Source on GitHub", href: "https://github.com/guyWhoWantsToCode/pdf-cleaner" },
      { label: "Download for Windows", href: "https://github.com/guyWhoWantsToCode/pdf-cleaner/releases" },
    ],
    shots: [
      [
        {
          src: "./projects/pdf-cleaner-narrow.webp",
          width: 420,
          height: 860,
          alt: "PDF Cleaner in a narrow window, with the PDF above the Keep, Skip and Delete buttons.",
          caption: "Narrow window",
        },
        {
          src: "./projects/pdf-cleaner-review.webp",
          width: 1440,
          height: 900,
          alt: "PDF Cleaner’s main window: a file list, a PDF in the viewer, and Keep, Skip and Delete buttons.",
          caption: "Reviewing a folder of sample PDFs",
        },
      ],
      [
        {
          src: "./projects/pdf-cleaner-duplicates.webp",
          width: 1440,
          height: 900,
          alt: "The duplicate finder showing two pairs of identical files, one copy of each marked for the Recycle Bin.",
          caption: "Finding exact duplicates",
        },
        {
          src: "./projects/pdf-cleaner-confirm.webp",
          width: 1440,
          height: 900,
          alt: "A confirmation dialog asking whether to move a PDF to the Recycle Bin.",
          caption: "Delete always asks first",
        },
      ],
    ],
  },
  {
    slug: "physics-sandbox",
    title: "Physics Sandbox",
    summary:
      "A 2D physics playground in the browser. Drop shapes, flood the room, set off explosions or open a black hole, and change gravity, wind and mass while it runs. A live panel tracks velocity and energy.",
    notes: ["Made with the assistance of Claude Code"],
    stack: ["JavaScript", "Matter.js", "Canvas", "HTML", "CSS"],
    year: "2026",
    links: [
      { label: "Open it in the browser", href: "https://guywhowantstocode.github.io/physics-sandbox/" },
      { label: "Source on GitHub", href: "https://github.com/guyWhoWantsToCode/physics-sandbox" },
    ],
    shots: [
      [
        {
          src: "./projects/physics-sandbox-explosion.webp",
          width: 1440,
          height: 900,
          alt: "Colored shapes thrown outward by an explosion at the center of the floor.",
          caption: "Explosion",
        },
        {
          src: "./projects/physics-sandbox-water.webp",
          width: 1440,
          height: 900,
          alt: "Colored shapes floating at the surface of a half-flooded room.",
          caption: "Buoyancy with the water turned up",
        },
      ],
      [
        {
          src: "./projects/physics-sandbox-black-hole.webp",
          width: 1920,
          height: 1200,
          alt: "Shapes spiraling around a black hole, leaving motion trails.",
          caption: "Zero gravity, one black hole, motion trails on",
        },
      ],
    ],
  },
  {
    slug: "pathfinder",
    title: "Pathfinder",
    summary:
      "Watch search algorithms find their way across a grid. Draw walls or generate a maze, then run BFS, DFS, Dijkstra, A* or Greedy Best-First, or race two of them on the same board and compare how many nodes each one visits.",
    notes: ["Made with the assistance of Claude Code"],
    stack: ["JavaScript", "HTML", "CSS"],
    year: "2026",
    links: [
      { label: "Open it in the browser", href: "https://guywhowantstocode.github.io/Pathfinder/" },
      { label: "Source on GitHub", href: "https://github.com/guyWhoWantsToCode/Pathfinder" },
    ],
    shots: [
      [
        {
          src: "./projects/pathfinder-compare.webp",
          width: 1920,
          height: 1093,
          alt: "A* and Dijkstra run side by side on the same board. Both find a 12-step path, but Dijkstra visits far more nodes.",
          caption: "A* visits 13 nodes, Dijkstra 96, for the same 12-step path",
        },
      ],
      [
        {
          src: "./projects/pathfinder-maze.webp",
          width: 1440,
          height: 900,
          alt: "A* search solving a generated maze, with the path in yellow.",
          caption: "A* through a generated maze",
        },
        {
          src: "./projects/pathfinder-light.webp",
          width: 1440,
          height: 900,
          alt: "Breadth-first search spreading across a board of scattered walls, in light mode.",
          caption: "Breadth-first search, light mode",
        },
        {
          src: "./projects/pathfinder-phone.webp",
          width: 800,
          height: 1640,
          alt: "Pathfinder’s phone layout with a solved maze.",
          caption: "On a phone",
        },
      ],
    ],
  },
];
