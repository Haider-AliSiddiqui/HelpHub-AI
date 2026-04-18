export const STORAGE_KEYS = {
  users: "helphub_users",
  requests: "helphub_requests",
  notifications: "helphub_notifications",
  messages: "helphub_messages",
  currentUser: "helphub_current_user",
} as const;

export const SKILLS = [
  "JavaScript",
  "HTML/CSS",
  "React",
  "Node.js",
  "Python",
  "UI/UX",
  "Graphic Design",
  "Content Writing",
  "Public Speaking",
  "Data Analysis",
  "Math Tutoring",
  "Career Guidance",
  "Git/GitHub",
  "Figma",
  "Firebase",
  "Interview Prep",
];

export const CATEGORIES = {
  "Web Development": [
    "website",
    "frontend",
    "javascript",
    "html",
    "css",
    "react",
    "bug",
    "responsive",
  ],
  Design: ["design", "figma", "ui", "ux", "poster", "brand"],
  Career: ["resume", "career", "job", "interview", "linkedin", "portfolio"],
  Academics: ["math", "assignment", "physics", "chemistry", "study", "exam", "tutor"],
  Content: ["writing", "content", "script", "copy", "blog"],
  Community: ["event", "volunteer", "community", "coordination", "mentor"],
} as const;

export const URGENCY_RULES = [
  { level: "Critical", words: ["asap", "urgent", "deadline", "today", "stuck", "production"] },
  { level: "High", words: ["soon", "issue", "blocked", "tomorrow", "important"] },
  { level: "Medium", words: ["guidance", "improve", "help", "review"] },
] as const;

export type User = {
  id: string;
  name: string;
  role: string;
  location: string;
  interests: string[];
  skills: string[];
  trustScore: number;
  badges: string[];
  contributions: number;
};

export type RequestItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  urgency: string;
  location: string;
  requesterId: string;
  helperIds: string[];
  status: string;
  createdAt: string;
  aiSummary: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  type: string;
  status: string;
  time: string;
};

export type MessageItem = {
  id: string;
  from: string;
  to: string;
  text: string;
  time: string;
};

export type DemoState = {
  users: User[];
  requests: RequestItem[];
  notifications: NotificationItem[];
  messages: MessageItem[];
  currentUserId: string;
};

const DEFAULT_USERS: User[] = [
  {
    id: "user-1",
    name: "Ayesha Khan",
    role: "Both",
    location: "Karachi",
    interests: ["Hackathons", "UI/UX", "Community Building"],
    skills: ["Figma", "UI/UX", "HTML/CSS", "Career Guidance"],
    trustScore: 92,
    badges: ["Design Ally", "Fast Responder", "Top Mentor"],
    contributions: 31,
  },
  {
    id: "user-2",
    name: "Hassan Ali",
    role: "Can Help",
    location: "Lahore",
    interests: ["Web Apps", "Teaching", "Open Source"],
    skills: ["JavaScript", "React", "Git/GitHub", "Node.js"],
    trustScore: 88,
    badges: ["Code Rescuer", "Bug Hunter"],
    contributions: 24,
  },
  {
    id: "user-3",
    name: "Sara Noor",
    role: "Need Help",
    location: "Islamabad",
    interests: ["Learning", "Data", "Public Speaking"],
    skills: ["Python", "Data Analysis"],
    trustScore: 74,
    badges: ["Community Voice"],
    contributions: 11,
  },
];

const DEFAULT_REQUESTS: RequestItem[] = [
  {
    id: "req-1",
    title: "Need help making my portfolio responsive before demo day",
    description:
      "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
    tags: ["HTML/CSS", "Responsive", "Portfolio"],
    category: "Web Development",
    urgency: "High",
    location: "Karachi",
    requesterId: "user-3",
    helperIds: ["user-1"],
    status: "Open",
    createdAt: "2026-04-17T10:00:00",
    aiSummary:
      "Responsive layout issue with a short deadline. Best helpers are frontend mentors comfortable with CSS grids and media queries.",
  },
  {
    id: "req-2",
    title: "Looking for Figma feedback on a volunteer event poster",
    description:
      "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.",
    tags: ["Figma", "Poster", "Design Review"],
    category: "Design",
    urgency: "Medium",
    location: "Lahore",
    requesterId: "user-1",
    helperIds: ["user-2"],
    status: "Open",
    createdAt: "2026-04-16T15:30:00",
    aiSummary:
      "A visual design critique request where feedback on hierarchy, spacing, and messaging would create the most value.",
  },
  {
    id: "req-3",
    title: "Need mock interview support for internship applications",
    description:
      "Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.",
    tags: ["Interview Prep", "Career", "Frontend"],
    category: "Career",
    urgency: "Low",
    location: "Remote",
    requesterId: "user-3",
    helperIds: ["user-1", "user-2"],
    status: "Solved",
    createdAt: "2026-04-14T09:15:00",
    aiSummary:
      "Career coaching request focused on confidence-building, behavioral answers, and entry-level frontend interviews.",
  },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "note-1",
    title: "New helper matched to your responsive portfolio request",
    type: "Match",
    status: "Unread",
    time: "12 min ago",
  },
  {
    id: "note-2",
    title: "Your trust score increased after a solved request",
    type: "Reputation",
    status: "Unread",
    time: "1 hr ago",
  },
  {
    id: "note-3",
    title: "AI Center detected rising demand for interview prep",
    type: "Insight",
    status: "Read",
    time: "Today",
  },
];

const DEFAULT_MESSAGES: MessageItem[] = [
  {
    id: "msg-1",
    from: "Ayesha Khan",
    to: "Sara Noor",
    text: "I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.",
    time: "09:45 AM",
  },
  {
    id: "msg-2",
    from: "Hassan Ali",
    to: "Ayesha Khan",
    text: "Your event poster concept is solid. I would tighten the CTA and reduce the background texture.",
    time: "11:10 AM",
  },
];

export const DEFAULT_STATE: DemoState = {
  users: DEFAULT_USERS,
  requests: DEFAULT_REQUESTS,
  notifications: DEFAULT_NOTIFICATIONS,
  messages: DEFAULT_MESSAGES,
  currentUserId: "user-1",
};

export function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export function initials(name = "U") {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function loadStoredState(): DemoState {
  if (typeof window === "undefined") {
    return DEFAULT_STATE;
  }

  const read = <T,>(key: string, fallback: T): T => {
    try {
      const value = window.localStorage.getItem(key);
      return value ? (JSON.parse(value) as T) : fallback;
    } catch {
      return fallback;
    }
  };

  const users = read(STORAGE_KEYS.users, DEFAULT_USERS);
  const requests = read(STORAGE_KEYS.requests, DEFAULT_REQUESTS);
  const notifications = read(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS);
  const messages = read(STORAGE_KEYS.messages, DEFAULT_MESSAGES);
  const currentUserId = read(STORAGE_KEYS.currentUser, users[0]?.id ?? "user-1");

  return { users, requests, notifications, messages, currentUserId };
}

export function persistState(state: DemoState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
  window.localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(state.requests));
  window.localStorage.setItem(
    STORAGE_KEYS.notifications,
    JSON.stringify(state.notifications),
  );
  window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(state.messages));
  window.localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(state.currentUserId));
}

export function getTopCategory(requests: RequestItem[]) {
  const counts = requests.reduce<Record<string, number>>((acc, request) => {
    acc[request.category] = (acc[request.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Community"
  );
}

export function suggestCategory(text: string) {
  const normalized = text.toLowerCase();
  let best = { category: "Community", score: 0 };

  Object.entries(CATEGORIES).forEach(([category, words]) => {
    const score = words.reduce((sum, word) => sum + Number(normalized.includes(word)), 0);
    if (score > best.score) {
      best = { category, score };
    }
  });

  return best.category;
}

export function detectUrgency(text: string) {
  const normalized = text.toLowerCase();
  for (const rule of URGENCY_RULES) {
    if (rule.words.some((word) => normalized.includes(word))) {
      return rule.level;
    }
  }
  return "Low";
}

export function suggestTags(text: string) {
  const normalized = text.toLowerCase();
  const tags = SKILLS.filter(
    (skill) =>
      normalized.includes(skill.toLowerCase()) ||
      normalized.includes(skill.toLowerCase().replace("/", "")),
  ).slice(0, 4);

  if (normalized.includes("portfolio")) tags.push("Portfolio");
  if (normalized.includes("responsive")) tags.push("Responsive");
  if (normalized.includes("interview")) tags.push("Interview Prep");
  if (normalized.includes("design")) tags.push("Design Review");

  return [...new Set(tags)].slice(0, 5);
}

export function rewriteDescription(text: string) {
  const trimmed = text.trim();
  if (!trimmed) {
    return "";
  }

  return `I need focused support with ${trimmed.charAt(0).toLowerCase() + trimmed.slice(1)}. A helper who can provide practical next steps, examples, and a quick review would be ideal.`;
}

export function deriveSkillSuggestions(interests: string[] = [], skills: string[] = []) {
  const joined = [...interests, ...skills].join(" ").toLowerCase();
  const helpWith = SKILLS.filter(
    (item) =>
      joined.includes(item.toLowerCase()) ||
      item.split(" ").some((part) => joined.includes(part.toLowerCase())),
  ).slice(0, 4);
  const needHelp = SKILLS.filter(
    (item) => !skills.includes(item) && !helpWith.includes(item),
  ).slice(0, 4);

  return {
    helpWith: helpWith.length
      ? helpWith
      : ["UI/UX", "Career Guidance", "Public Speaking"],
    needHelp: needHelp.length ? needHelp : ["Git/GitHub", "Interview Prep", "React"],
  };
}
