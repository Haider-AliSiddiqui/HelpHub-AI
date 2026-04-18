"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { RequestCard } from "@/app/components/helphub/request-card";
import { HelpHubShell, PageHero } from "@/app/components/helphub/shell";
import { ToastStack } from "@/app/components/helphub/toast-stack";
import { useHelphubStore } from "@/app/components/helphub/use-helphub-store";
import {
  deriveSkillSuggestions,
  detectUrgency,
  getTopCategory,
  initials,
  makeId,
  rewriteDescription,
  suggestCategory,
  suggestTags,
} from "@/app/utils/helphub-data";

export function LandingPage() {
  const store = useHelphubStore();
  const solved = store.requests.filter((request) => request.status === "Solved").length;
  const topScore = Math.max(...store.users.map((user) => user.trustScore));

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/", label: "Home" },
          { href: "/explore", label: "Explore" },
          { href: "/leaderboard", label: "Leaderboard" },
          { href: "/ai-center", label: "AI Center" },
        ]}
        actions={
          <>
            <Link className="pill" href="/notifications">
              Live community signals
            </Link>
            <Link className="btn btn-primary" href="/auth">
              Join the platform
            </Link>
          </>
        }
        siteShell
      >
        <main>
          <section className="hero">
            <div className="container hero-grid">
              <div className="hero-copy fade-in">
                <p className="eyebrow">SMIT Grand Coding Night 2026</p>
                <h1>Find help faster. Become help that matters.</h1>
                <p>
                  HelpHub AI is a community-powered support network for
                  students, mentors, creators, and builders. Ask for help,
                  offer help, track impact, and let AI surface smarter matches
                  across the platform.
                </p>
                <div className="hero-actions">
                  <Link className="btn btn-primary" href="/dashboard">
                    Open product demo
                  </Link>
                  <Link className="btn btn-secondary" href="/create-request">
                    Post a request
                  </Link>
                </div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <p className="eyebrow">Members</p>
                    <div className="stat-value">{store.users.length * 128}+</div>
                    <p>Students, mentors, and helpers in the loop.</p>
                  </div>
                  <div className="stat-card">
                    <p className="eyebrow">Requests</p>
                    <div className="stat-value">{store.requests.length * 18}+</div>
                    <p>Support posts shared across learning journeys.</p>
                  </div>
                  <div className="stat-card">
                    <p className="eyebrow">Solved</p>
                    <div className="stat-value">{solved * 23}+</div>
                    <p>Problems resolved through fast community action.</p>
                  </div>
                </div>
              </div>
              <div className="hero-panel fade-in">
                <span className="orb" />
                <p className="eyebrow">Live product feel</p>
                <h2>More than a form. More like an ecosystem.</h2>
                <p>
                  A polished multi-page experience inspired by product
                  platforms, with AI summaries, trust scores, contribution
                  signals, notifications, and leaderboard momentum built
                  directly in HTML, CSS, JavaScript, and LocalStorage.
                </p>
                <div className="stack">
                  <div className="feature-card" style={{ color: "black" }}>
                    <h3>AI request intelligence</h3>
                    <p style={{ color: "black" }}>
                      Auto-categorization, urgency detection, tags, rewrite
                      suggestions, and trend snapshots.
                    </p>
                  </div>
                  <div className="feature-card" style={{ color: "black" }}>
                    <h3>Community trust graph</h3>
                    <p style={{ color: "black" }}>
                      Badges, helper rankings, trust score boosts, and visible
                      contribution history.
                    </p>
                  </div>
                  <div className="feature-card" style={{ color: "black" }}>
                    <h3>{topScore}%</h3>
                    <p style={{ color: "black" }}>
                      Top trust score currently active across the sample mentor
                      network.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Core flow</p>
                  <h2>From struggling alone to solving together</h2>
                </div>
                <Link className="btn btn-secondary" href="/onboarding">
                  Try onboarding AI
                </Link>
              </div>
              <div className="card-grid">
                <article className="feature-card fade-in">
                  <h3>Ask for help clearly</h3>
                  <p>
                    Create structured requests with category, urgency, AI
                    suggestions, and tags that attract the right people.
                  </p>
                </article>
                <article className="feature-card fade-in">
                  <h3>Discover the right people</h3>
                  <p>
                    Use the explore feed, helper lists, notifications, and
                    messaging to move quickly once a match happens.
                  </p>
                </article>
                <article className="feature-card fade-in">
                  <h3>Track real contribution</h3>
                  <p>
                    Trust scores, badges, solved requests, and rankings help
                    the community recognize meaningful support.
                  </p>
                </article>
              </div>
            </div>
          </section>
          <section className="section">
            <div className="container">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Featured requests</p>
                  <h2>Community problems currently in motion</h2>
                </div>
                <Link className="btn btn-secondary" href="/explore">
                  View full feed
                </Link>
              </div>
              <div className="card-grid">
                {store.requests.slice(0, 3).map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    users={store.users}
                  />
                ))}
              </div>
            </div>
          </section>
        </main>
        <footer className="footer">
          <div className="container">
            HelpHub AI is built as a premium-feel, multi-page community support
            product using HTML, CSS, JavaScript, and LocalStorage.
          </div>
        </footer>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function AuthPage() {
  const router = useRouter();
  const store = useHelphubStore();
  const [selectedUserId, setSelectedUserId] = useState(store.currentUser?.id ?? "user-1");
  const [role, setRole] = useState(store.currentUser?.role ?? "Both");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const users = store.users.map((user) =>
      user.id === selectedUserId ? { ...user, role } : user,
    );
    store.updateUsers(users);
    store.setCurrentUserId(selectedUserId);
    store.showToast("Authentication simulated. Redirecting to dashboard.");
    window.setTimeout(() => router.push("/dashboard"), 600);
  };

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/", label: "Home" },
          { href: "/explore", label: "Explore" },
          { href: "/leaderboard", label: "Leaderboard" },
        ]}
      >
        <main className="auth-layout container">
          <div className="auth-wrap">
            <section className="auth-side fade-in">
              <p className="eyebrow">Community access</p>
              <h1 style={{ fontSize: "clamp(2.4rem, 4vw, 4rem)" }}>
                Enter the support network.
              </h1>
              <p>
                Choose a demo identity, set your role, and jump into a
                multi-page product flow designed for asking, offering, and
                tracking help with a premium interface.
              </p>
              <ul>
                <li>Role-based entry for Need Help, Can Help, or Both</li>
                <li>
                  Direct path into dashboard, requests, AI Center, and community
                  feed
                </li>
                <li>Persistent demo session powered by LocalStorage</li>
              </ul>
            </section>
            <section className="auth-card fade-in">
              <p className="section-kicker">Login / Signup</p>
              <h2>Authenticate your community profile</h2>
              <form className="stack" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="auth-user">Select demo user</label>
                  <select
                    id="auth-user"
                    value={selectedUserId}
                    onChange={(event) => {
                      const nextUserId = event.target.value;
                      const nextUser = store.users.find(
                        (user) => user.id === nextUserId,
                      );
                      setSelectedUserId(nextUserId);
                      setRole(nextUser?.role ?? "Both");
                    }}
                  >
                    {store.users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="auth-role">Role selection</label>
                  <select
                    id="auth-role"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                  >
                    <option>Need Help</option>
                    <option>Can Help</option>
                    <option>Both</option>
                  </select>
                </div>
                <div className="auth-grid">
                  <div className="field">
                    <label>Email</label>
                    <input type="email" defaultValue="community@helphub.ai" />
                  </div>
                  <div className="field">
                    <label>Password</label>
                    <input type="password" defaultValue="demo1234" />
                  </div>
                </div>
                <button className="btn btn-primary" type="submit">
                  Continue to dashboard
                </button>
              </form>
            </section>
          </div>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function DashboardPage() {
  const store = useHelphubStore();
  const currentUser = store.currentUser;
  const helpingCount = store.requests.filter((request) =>
    currentUser ? request.helperIds.includes(currentUser.id) : false,
  ).length;

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/create-request", label: "Create Request" },
          { href: "/messages", label: "Messages" },
          { href: "/profile", label: "Profile" },
        ]}
        actions={
          <>
            <Link className="pill" href="/notifications">
              Notifications
            </Link>
            <Link className="btn btn-primary" href="/ai-center">
              Open AI Center
            </Link>
          </>
        }
        siteShell
      >
        <main className="container">
          <section className="page-hero">
            <div className="panel">
              <p className="eyebrow">Dashboard</p>
              <h1 style={{ fontSize: "clamp(2.3rem, 4vw, 4.2rem)" }}>
                Welcome back, {currentUser?.name}.
              </h1>
              <p>
                Your command center for requests, AI insights, helper momentum,
                and live community activity.
              </p>
            </div>
          </section>
          <section className="mini-grid section">
            <div className="stat-card">
              <p className="eyebrow">Trust score</p>
              <div className="stat-value">{currentUser?.trustScore}%</div>
              <p>Driven by solved requests and consistent support.</p>
            </div>
            <div className="stat-card">
              <p className="eyebrow">Helping</p>
              <div className="stat-value">{helpingCount}</div>
              <p>Requests where you are currently listed as a helper.</p>
            </div>
            <div className="stat-card">
              <p className="eyebrow">Open requests</p>
              <div className="stat-value">
                {store.requests.filter((request) => request.status === "Open").length}
              </div>
              <p>Community requests currently active across the feed.</p>
            </div>
            <div className="stat-card">
              <p className="eyebrow">AI pulse</p>
              <div className="stat-value">
                {
                  store.requests.filter((request) => request.category === "Career")
                    .length
                }{" "}
                trends
              </div>
              <p>Trend count detected in the latest request activity.</p>
            </div>
          </section>
          <section className="dashboard-grid section">
            <div className="stack">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Recent requests</p>
                  <h2>What the community needs right now</h2>
                </div>
                <Link className="btn btn-secondary" href="/explore">
                  Go to feed
                </Link>
              </div>
              <div className="stack">
                {store.requests.slice(0, 3).map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    users={store.users}
                  />
                ))}
              </div>
            </div>
            <div className="stack">
              <div className="panel">
                <p className="section-kicker">AI insights</p>
                <h3>Suggested actions for you</h3>
                <div>
                  <div className="metric">
                    <span>Most requested category</span>
                    <strong>{getTopCategory(store.requests)}</strong>
                  </div>
                  <div className="metric">
                    <span>Your strongest trust driver</span>
                    <strong>{currentUser?.badges[0]}</strong>
                  </div>
                  <div className="metric">
                    <span>AI says you can mentor in</span>
                    <strong>
                      {deriveSkillSuggestions(
                        currentUser?.interests ?? [],
                        currentUser?.skills ?? [],
                      ).helpWith.join(", ")}
                    </strong>
                  </div>
                  <div className="metric">
                    <span>Your active requests</span>
                    <strong>
                      {
                        store.requests.filter(
                          (request) => request.requesterId === currentUser?.id,
                        ).length
                      }
                    </strong>
                  </div>
                </div>
              </div>
              <div className="panel">
                <p className="section-kicker">Notifications</p>
                <h3>Latest updates</h3>
                <div className="notif-list">
                  {store.notifications.slice(0, 3).map((note) => (
                    <div key={note.id} className="notif-item">
                      <div>
                        <strong>{note.title}</strong>
                        <p>
                          {note.type} • {note.time}
                        </p>
                      </div>
                      <span
                        className={`tag ${note.status === "Unread" ? "urgent" : ""}`}
                      >
                        {note.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function ExplorePage() {
  const store = useHelphubStore();
  const [filters, setFilters] = useState({
    category: "",
    urgency: "",
    skill: "",
    location: "",
  });

  const filteredRequests = useMemo(
    () =>
      store.requests.filter(
        (request) =>
          (!filters.category || request.category === filters.category) &&
          (!filters.urgency || request.urgency === filters.urgency) &&
          (!filters.skill ||
            request.tags.join(" ").toLowerCase().includes(filters.skill.toLowerCase())) &&
          (!filters.location ||
            request.location.toLowerCase().includes(filters.location.toLowerCase())),
      ),
    [filters, store.requests],
  );

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/leaderboard", label: "Leaderboard" },
          { href: "/notifications", label: "Notifications" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Explore / Feed"
            title="Browse help requests with filterable community context."
            description="Filter by category, urgency, skills, and location to surface the best matches."
          />
          <section className="feed-grid section">
            <form className="panel stack">
              <div>
                <p className="section-kicker">Filters</p>
                <h2>Refine the feed</h2>
              </div>
              <div className="field">
                <label>Category</label>
                <select
                  value={filters.category}
                  onChange={(event) =>
                    setFilters((current) => ({
                      ...current,
                      category: event.target.value,
                    }))
                  }
                >
                  <option value="">All categories</option>
                  <option>Web Development</option>
                  <option>Design</option>
                  <option>Career</option>
                  <option>Academics</option>
                  <option>Content</option>
                  <option>Community</option>
                </select>
              </div>
              <div className="field">
                <label>Urgency</label>
                <select
                  value={filters.urgency}
                  onChange={(event) =>
                    setFilters((current) => ({
                      ...current,
                      urgency: event.target.value,
                    }))
                  }
                >
                  <option value="">All urgency levels</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div className="field">
                <label>Skills</label>
                <input
                  type="text"
                  placeholder="React, Figma, Git/GitHub"
                  value={filters.skill}
                  onChange={(event) =>
                    setFilters((current) => ({
                      ...current,
                      skill: event.target.value,
                    }))
                  }
                />
              </div>
              <div className="field">
                <label>Location</label>
                <input
                  type="text"
                  placeholder="Karachi, Lahore, Remote"
                  value={filters.location}
                  onChange={(event) =>
                    setFilters((current) => ({
                      ...current,
                      location: event.target.value,
                    }))
                  }
                />
              </div>
            </form>
            <div className="stack">
              {filteredRequests.length ? (
                filteredRequests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    users={store.users}
                  />
                ))
              ) : (
                <div className="panel">
                  <h3>No requests found</h3>
                  <p>Try broadening the filters to surface more matches.</p>
                </div>
              )}
            </div>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function CreateRequestPage() {
  const router = useRouter();
  const store = useHelphubStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [urgency, setUrgency] = useState("High");

  const combined = `${title} ${description}`;
  const suggestedTagList = suggestTags(combined);

  const handleApplyAi = () => {
    setCategory(suggestCategory(combined));
    setUrgency(detectUrgency(combined));
    setTags(suggestedTagList.join(", "));
    if (description.trim()) {
      setDescription(rewriteDescription(description));
    }
    store.showToast("AI suggestions applied to the request form.");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!store.currentUser) {
      return;
    }

    const request = {
      id: makeId("req"),
      title: title.trim(),
      description: description.trim(),
      tags: tags
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      category,
      urgency,
      location: store.currentUser.location,
      requesterId: store.currentUser.id,
      helperIds: [],
      status: "Open",
      createdAt: new Date().toISOString(),
      aiSummary: `AI summary: ${category} request with ${urgency.toLowerCase()} urgency. Best suited for members with ${tags || "relevant"} expertise.`,
    };
    const notifications = [
      {
        id: makeId("note"),
        title: `Your request "${request.title}" is now live in the community feed`,
        type: "Request",
        status: "Unread",
        time: "Just now",
      },
      ...store.notifications,
    ];
    store.updateRequests([request, ...store.requests]);
    store.updateNotifications(notifications);
    store.showToast("Request created successfully.");
    router.push(`/request-detail?id=${request.id}`);
  };

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/create-request", label: "Create Request" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Create request"
            title="Turn a rough problem into a clear help request."
            description="Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite."
          />
          <section className="detail-grid section">
            <form className="form-card stack" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="request-title">Title</label>
                <input
                  id="request-title"
                  type="text"
                  placeholder="Need review on my JavaScript quiz app before submission"
                  required
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="request-description">Description</label>
                <textarea
                  id="request-description"
                  placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
                  required
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="request-tags">Tags</label>
                  <input
                    id="request-tags"
                    type="text"
                    placeholder="JavaScript, Debugging, Review"
                    value={tags}
                    onChange={(event) => setTags(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="request-category">Category</label>
                  <select
                    id="request-category"
                    required
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                  >
                    <option>Web Development</option>
                    <option>Design</option>
                    <option>Career</option>
                    <option>Academics</option>
                    <option>Content</option>
                    <option>Community</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="request-urgency">Urgency</label>
                  <select
                    id="request-urgency"
                    required
                    value={urgency}
                    onChange={(event) => setUrgency(event.target.value)}
                  >
                    <option>Critical</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
              <div className="row">
                <button className="btn btn-secondary" type="button" onClick={handleApplyAi}>
                  Apply AI suggestions
                </button>
                <button className="btn btn-primary" type="submit">
                  Publish request
                </button>
              </div>
            </form>
            <aside className="panel">
              <p className="section-kicker">AI assistant</p>
              <h2>Smart request guidance</h2>
              <div>
                <div className="metric">
                  <span>Suggested category</span>
                  <strong>{suggestCategory(combined)}</strong>
                </div>
                <div className="metric">
                  <span>Detected urgency</span>
                  <strong>{detectUrgency(combined)}</strong>
                </div>
                <div className="metric">
                  <span>Suggested tags</span>
                  <strong>
                    {suggestedTagList.join(", ") || "Add more detail for smarter tags"}
                  </strong>
                </div>
                <div className="metric">
                  <span>Rewrite suggestion</span>
                  <strong>
                    {rewriteDescription(description) ||
                      "Start describing the challenge to generate a stronger version."}
                  </strong>
                </div>
              </div>
            </aside>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function RequestDetailPage({ requestId }: { requestId?: string }) {
  const store = useHelphubStore();
  const currentUser = store.currentUser;
  const request =
    store.requests.find((item) => item.id === requestId) ?? store.requests[0];
  const requester = store.users.find((user) => user.id === request?.requesterId);
  const helpers = store.users.filter((user) => request?.helperIds.includes(user.id));

  if (!request) {
    return null;
  }

  const handleHelp = () => {
    if (!currentUser) {
      return;
    }

    if (request.helperIds.includes(currentUser.id)) {
      store.showToast("You’re already listed as a helper.");
      return;
    }

    const requests = store.requests.map((item) =>
      item.id === request.id
        ? { ...item, helperIds: [...item.helperIds, currentUser.id] }
        : item,
    );
    const notifications = [
      {
        id: makeId("note"),
        title: `${currentUser.name} offered help on "${request.title}"`,
        type: "Match",
        status: "Unread",
        time: "Just now",
      },
      ...store.notifications,
    ];
    store.updateRequests(requests);
    store.updateNotifications(notifications);
    store.showToast("You’ve been added to the helper list.");
  };

  const handleSolved = () => {
    if (!currentUser) {
      return;
    }

    const users = store.users.map((user) =>
      user.id === currentUser.id
        ? {
            ...user,
            trustScore: Math.min(100, user.trustScore + 3),
            contributions: user.contributions + 1,
          }
        : user,
    );
    const requests = store.requests.map((item) =>
      item.id === request.id ? { ...item, status: "Solved" } : item,
    );
    const notifications = [
      {
        id: makeId("note"),
        title: `"${request.title}" was marked as solved`,
        type: "Status",
        status: "Unread",
        time: "Just now",
      },
      ...store.notifications,
    ];
    store.updateUsers(users);
    store.updateRequests(requests);
    store.updateNotifications(notifications);
    store.showToast("Request marked as solved and trust score updated.");
  };

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/messages", label: "Messages" },
        ]}
      >
        <main className="container">
          <section className="page-hero">
            <div className="panel">
              <p className="eyebrow">Request detail</p>
              <div className="tag-row">
                <span className="tag">{request.category}</span>
                <span
                  className={`tag ${["Critical", "High"].includes(request.urgency) ? "urgent" : ""}`}
                >
                  {request.urgency}
                </span>
                <span className={`tag ${request.status === "Solved" ? "success" : ""}`}>
                  {request.status}
                </span>
              </div>
              <h1 style={{ fontSize: "clamp(2.1rem, 4vw, 3.8rem)" }}>{request.title}</h1>
              <p>{request.description}</p>
            </div>
          </section>
          <section className="detail-grid section">
            <div className="stack">
              <div className="panel">
                <p className="section-kicker">AI summary</p>
                <h3>What this request needs</h3>
                <p>{request.aiSummary}</p>
                <div className="tag-row">
                  {request.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="panel">
                <p className="section-kicker">Actions</p>
                <div className="row">
                  <button className="btn btn-primary" onClick={handleHelp}>
                    I can help
                  </button>
                  <button className="btn btn-secondary" onClick={handleSolved}>
                    Mark as solved
                  </button>
                </div>
              </div>
            </div>
            <aside className="stack">
              <div className="panel">
                <p className="section-kicker">Requester</p>
                <div className="user-line">
                  <div className="avatar teal">{initials(requester?.name)}</div>
                  <div>
                    <strong>{requester?.name ?? "Unknown user"}</strong>
                    <p>
                      {request.location} • Trust {requester?.trustScore ?? 0}%
                    </p>
                  </div>
                </div>
              </div>
              <div className="panel">
                <p className="section-kicker">Helpers</p>
                <h3>People ready to support</h3>
                <div className="helper-list">
                  {helpers.length ? (
                    helpers.map((helper) => (
                      <div key={helper.id} className="helper-item">
                        <div className="user-line">
                          <div className="avatar">{initials(helper.name)}</div>
                          <div>
                            <strong>{helper.name}</strong>
                            <p>{helper.skills.slice(0, 3).join(", ")}</p>
                          </div>
                        </div>
                        <span className="tag">Trust {helper.trustScore}%</span>
                      </div>
                    ))
                  ) : (
                    <p className="muted">
                      No helpers have joined yet. Be the first to support this
                      request.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function MessagesPage() {
  const store = useHelphubStore();
  const [to, setTo] = useState("Ayesha Khan");
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!store.currentUser || !text.trim()) {
      return;
    }

    store.updateMessages([
      {
        id: makeId("msg"),
        from: store.currentUser.name,
        to,
        text: text.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      ...store.messages,
    ]);
    setText("");
    store.showToast("Message sent.");
  };

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/messages", label: "Messages" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Interaction / Messaging"
            title="Keep support moving through direct communication."
            description="Basic messaging gives helpers and requesters a clear follow-up path once a match happens."
          />
          <section className="detail-grid section">
            <div className="panel">
              <p className="section-kicker">Conversation stream</p>
              <h2>Recent messages</h2>
              <div className="message-list">
                {store.messages.map((message) => (
                  <div key={message.id} className="message-item">
                    <div>
                      <strong>
                        {message.from} → {message.to}
                      </strong>
                      <p>{message.text}</p>
                    </div>
                    <span className="tag">{message.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <form className="form-card stack" onSubmit={handleSubmit}>
              <p className="section-kicker">Send message</p>
              <h2>Start a conversation</h2>
              <div className="field">
                <label>To</label>
                <select value={to} onChange={(event) => setTo(event.target.value)}>
                  <option>Ayesha Khan</option>
                  <option>Hassan Ali</option>
                  <option>Sara Noor</option>
                </select>
              </div>
              <div className="field">
                <label>Message</label>
                <textarea
                  placeholder="Share support details, ask for files, or suggest next steps."
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                />
              </div>
              <button className="btn btn-primary" type="submit">
                Send
              </button>
            </form>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function LeaderboardPage() {
  const store = useHelphubStore();
  const users = [...store.users].sort(
    (a, b) => b.trustScore - a.trustScore || b.contributions - a.contributions,
  );

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/leaderboard", label: "Leaderboard" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Leaderboard"
            title="Recognize the people who keep the community moving."
            description="Trust score, contribution count, and badges create visible momentum for reliable helpers."
          />
          <section className="leader-grid section">
            <div className="panel">
              <p className="section-kicker">Top helpers</p>
              <h2>Rankings</h2>
              <div className="rank-list">
                {users.map((user, index) => (
                  <div key={user.id} className="rank-item">
                    <div className="user-line">
                      <div
                        className={`avatar ${
                          index === 0 ? "teal" : index === 1 ? "dark" : ""
                        }`}
                      >
                        {initials(user.name)}
                      </div>
                      <div>
                        <strong>
                          #{index + 1} {user.name}
                        </strong>
                        <p>{user.skills.slice(0, 3).join(", ")}</p>
                      </div>
                    </div>
                    <div className="center">
                      <strong>{user.trustScore}%</strong>
                      <p>{user.contributions} contributions</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <p className="section-kicker">Badge system</p>
              <h2>Trust and achievement</h2>
              <div className="stack">
                {users.slice(0, 3).map((user) => (
                  <div key={user.id} className="badge-card">
                    <h3>{user.name}</h3>
                    <p>{user.badges.join(" • ")}</p>
                    <div className="progress">
                      <span style={{ width: `${user.trustScore}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function AiCenterPage() {
  const store = useHelphubStore();

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/create-request", label: "Create Request" },
          { href: "/ai-center", label: "AI Center" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="AI Center"
            title="See what the platform intelligence is noticing."
            description="AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations."
          />
          <section className="stack section">
            <div className="mini-grid">
              <div className="stat-card">
                <p className="eyebrow">Trend pulse</p>
                <div className="stat-value">{getTopCategory(store.requests)}</div>
                <p>
                  Most common support area based on active community requests.
                </p>
              </div>
              <div className="stat-card">
                <p className="eyebrow">Urgency watch</p>
                <div className="stat-value">
                  {
                    store.requests.filter((request) =>
                      ["High", "Critical"].includes(request.urgency),
                    ).length
                  }
                </div>
                <p>
                  Requests currently flagged high priority by the urgency
                  detector.
                </p>
              </div>
              <div className="stat-card">
                <p className="eyebrow">Mentor pool</p>
                <div className="stat-value">
                  {store.users.filter((user) => user.trustScore >= 85).length}
                </div>
                <p>
                  Trusted helpers with strong response history and contribution
                  signals.
                </p>
              </div>
            </div>
            <div className="panel">
              <p className="section-kicker">AI recommendations</p>
              <h2>Requests needing attention</h2>
              <div className="stack">
                {store.requests.slice(0, 4).map((request) => (
                  <div key={request.id} className="timeline-item">
                    <strong>{request.title}</strong>
                    <p>{request.aiSummary}</p>
                    <div className="tag-row">
                      <span className="tag">{request.category}</span>
                      <span className="tag">{request.urgency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function NotificationsPage() {
  const store = useHelphubStore();

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/notifications", label: "Notifications" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Notifications"
            title="Stay updated on requests, helpers, and trust signals."
            description="Track new matches, solved items, AI insights, and reputation changes in one place."
          />
          <section className="section">
            <div className="panel">
              <p className="section-kicker">Live updates</p>
              <h2>Notification feed</h2>
              <div className="notif-list">
                {store.notifications.map((note) => (
                  <div key={note.id} className="notif-item">
                    <div>
                      <strong>{note.title}</strong>
                      <p>
                        {note.type} • {note.time}
                      </p>
                    </div>
                    <button
                      className="btn btn-secondary"
                      onClick={() =>
                        store.updateNotifications(
                          store.notifications.map((item) =>
                            item.id === note.id ? { ...item, status: "Read" } : item,
                          ),
                        )
                      }
                    >
                      {note.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function ProfilePage() {
  const store = useHelphubStore();
  const currentUser = store.currentUser;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!currentUser) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    store.updateUsers(
      store.users.map((user) =>
        user.id === currentUser.id
          ? {
              ...user,
              name: String(formData.get("name") ?? "").trim(),
              location: String(formData.get("location") ?? "").trim(),
              skills: String(formData.get("skills") ?? "")
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
              interests: String(formData.get("interests") ?? "")
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            }
          : user,
      ),
    );
    store.showToast("Profile updated.");
  };

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/onboarding", label: "Onboarding" },
          { href: "/profile", label: "Profile" },
        ]}
      >
        <main className="container">
          <section className="page-hero">
            <div className="panel">
              <p className="eyebrow">Profile</p>
              <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>
                {currentUser?.name}
              </h1>
              <p>
                {currentUser?.role} • {currentUser?.location}
              </p>
            </div>
          </section>
          <section className="profile-grid section">
            <div className="stack">
              <div className="panel">
                <p className="section-kicker">Public profile</p>
                <h2>Skills and reputation</h2>
                <div className="metric">
                  <span>Trust score</span>
                  <strong>{currentUser?.trustScore}%</strong>
                </div>
                <div className="metric">
                  <span>Contributions</span>
                  <strong>{currentUser?.contributions}</strong>
                </div>
                <div className="stack">
                  <div>
                    <strong>Skills</strong>
                    <div className="tag-row" style={{ marginTop: 10 }}>
                      {currentUser?.skills.map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <strong>Badges</strong>
                    <div className="tag-row" style={{ marginTop: 10 }}>
                      {currentUser?.badges.map((badge) => (
                        <span key={badge} className="tag">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <form className="form-card stack" onSubmit={handleSubmit}>
              <p className="section-kicker">Edit profile</p>
              <h2>Update your identity</h2>
              <div className="profile-form">
                <div className="field">
                  <label>Name</label>
                  <input
                    name="name"
                    type="text"
                    defaultValue={currentUser?.name ?? ""}
                  />
                </div>
                <div className="field">
                  <label>Location</label>
                  <input
                    name="location"
                    type="text"
                    defaultValue={currentUser?.location ?? ""}
                  />
                </div>
                <div className="field-full">
                  <label>Skills</label>
                  <input
                    name="skills"
                    type="text"
                    defaultValue={currentUser?.skills.join(", ") ?? ""}
                  />
                </div>
                <div className="field-full">
                  <label>Interests</label>
                  <input
                    name="interests"
                    type="text"
                    defaultValue={currentUser?.interests.join(", ") ?? ""}
                  />
                </div>
              </div>
              <button className="btn btn-primary" type="submit">
                Save profile
              </button>
            </form>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function OnboardingPage() {
  const store = useHelphubStore();
  const currentUser = store.currentUser;
  const [formState, setFormState] = useState({
    name: currentUser?.name ?? "",
    location: currentUser?.location ?? "",
    skills: currentUser?.skills.join(", ") ?? "",
    interests: currentUser?.interests.join(", ") ?? "",
  });

  const suggestions = deriveSkillSuggestions(
    formState.interests
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    formState.skills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!store.currentUser) {
      return;
    }

    store.updateUsers(
      store.users.map((user) =>
        user.id === store.currentUser?.id
          ? {
              ...user,
              name: formState.name.trim(),
              location: formState.location.trim(),
              skills: formState.skills
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
              interests: formState.interests
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            }
          : user,
      ),
    );
    store.showToast("Onboarding details saved.");
  };

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/explore", label: "Explore" },
          { href: "/profile", label: "Profile" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Onboarding"
            title="Shape your support identity with AI suggestions."
            description="Name your strengths, interests, and location so the system can recommend where you can help and where you may need backup."
          />
          <section className="two-col section">
            <form className="form-card stack" onSubmit={handleSubmit}>
              <div className="field">
                <label>Switch demo user</label>
                <select
                  value={store.currentUserId}
                  onChange={(event) => {
                    const nextUser =
                      store.users.find((user) => user.id === event.target.value) ??
                      store.users[0];
                    store.setCurrentUserId(event.target.value);
                    setFormState({
                      name: nextUser?.name ?? "",
                      location: nextUser?.location ?? "",
                      skills: nextUser?.skills.join(", ") ?? "",
                      interests: nextUser?.interests.join(", ") ?? "",
                    });
                  }}
                >
                  {store.users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>Name</label>
                  <input
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                  />
                </div>
                <div className="field">
                  <label>Location</label>
                  <input
                    name="location"
                    type="text"
                    value={formState.location}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        location: event.target.value,
                      }))
                    }
                  />
                </div>
                <div className="field-full">
                  <label>Skills</label>
                  <input
                    name="skills"
                    type="text"
                    placeholder="JavaScript, UI/UX, Public Speaking"
                    value={formState.skills}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        skills: event.target.value,
                      }))
                    }
                  />
                </div>
                <div className="field-full">
                  <label>Interests</label>
                  <input
                    name="interests"
                    type="text"
                    placeholder="Hackathons, mentoring, startups"
                    value={formState.interests}
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        interests: event.target.value,
                      }))
                    }
                  />
                </div>
              </div>
              <button className="btn btn-primary" type="submit">
                Save onboarding
              </button>
            </form>
            <aside className="panel stack">
              <div>
                <p className="section-kicker">AI suggestions</p>
                <h2>Your likely contribution map</h2>
              </div>
              <div>
                <div className="metric">
                  <span>You can likely help with</span>
                  <strong>{suggestions.helpWith.join(", ")}</strong>
                </div>
                <div className="metric">
                  <span>You may want support in</span>
                  <strong>{suggestions.needHelp.join(", ")}</strong>
                </div>
                <div className="metric">
                  <span>Suggested role fit</span>
                  <strong>
                    {formState.skills.split(",").filter((item) => item.trim()).length > 2
                      ? "Both"
                      : "Need Help"}
                  </strong>
                </div>
              </div>
            </aside>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}

export function AdminPage() {
  const store = useHelphubStore();
  const averageTrust = Math.round(
    store.users.reduce((sum, user) => sum + user.trustScore, 0) /
      Math.max(store.users.length, 1),
  );

  return (
    <>
      <HelpHubShell
        navItems={[
          { href: "/dashboard", label: "Dashboard" },
          { href: "/notifications", label: "Notifications" },
          { href: "/admin", label: "Admin" },
        ]}
      >
        <main className="container">
          <PageHero
            eyebrow="Admin panel"
            title="Moderation and analytics overview."
            description="Bonus admin visibility for managing request quality and understanding platform health."
          />
          <section className="admin-grid section">
            <div className="panel">
              <p className="section-kicker">Requests</p>
              <h2>Moderation table</h2>
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Requester</th>
                  </tr>
                </thead>
                <tbody>
                  {store.requests.map((request) => {
                    const requester = store.users.find(
                      (user) => user.id === request.requesterId,
                    );
                    return (
                      <tr key={request.id}>
                        <td>{request.title}</td>
                        <td>{request.category}</td>
                        <td>{request.urgency}</td>
                        <td>{request.status}</td>
                        <td>{requester?.name ?? "Unknown"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="panel">
              <p className="section-kicker">Analytics</p>
              <h2>Platform metrics</h2>
              <div>
                <div className="metric">
                  <span>Total users</span>
                  <strong>{store.users.length}</strong>
                </div>
                <div className="metric">
                  <span>Total requests</span>
                  <strong>{store.requests.length}</strong>
                </div>
                <div className="metric">
                  <span>Solved requests</span>
                  <strong>
                    {store.requests.filter((request) => request.status === "Solved").length}
                  </strong>
                </div>
                <div className="metric">
                  <span>Average trust score</span>
                  <strong>{averageTrust}%</strong>
                </div>
              </div>
            </div>
          </section>
        </main>
      </HelpHubShell>
      <ToastStack toasts={store.toasts} />
    </>
  );
}
