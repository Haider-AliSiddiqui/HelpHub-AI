"use client";

import Link from "next/link";
import { RequestItem, User } from "@/app/utils/helphub-data";

export function RequestCard({
  request,
  users,
}: {
  request: RequestItem;
  users: User[];
}) {
  const requester = users.find((user) => user.id === request.requesterId);

  return (
    <article className="request-card fade-in">
      <div className="card-meta">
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
      <h3>{request.title}</h3>
      <p>{request.description}</p>
      <div className="tag-row">
        {request.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div
        className="list-item"
        style={{ paddingBottom: 0, borderBottom: 0 }}
      >
        <div>
          <strong>{requester?.name ?? "Unknown user"}</strong>
          <p>
            {request.location} • {request.helperIds.length} helper
            {request.helperIds.length === 1 ? "" : "s"} interested
          </p>
        </div>
        <Link className="btn btn-secondary" href={`/request-detail?id=${request.id}`}>
          Open details
        </Link>
      </div>
    </article>
  );
}
