import { NextResponse } from "next/server";
import type { GitHubUser } from "@/lib/types";

const GITHUB_API = "https://api.github.com";

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function GET() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "your-username";

  try {
    const [userRes, eventsRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${username}`, {
        headers: getHeaders(),
        next: { revalidate: 3600 },
      }),
      fetch(`${GITHUB_API}/users/${username}/events/public?per_page=100`, {
        headers: getHeaders(),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok) {
      throw new Error(`GitHub API error: ${userRes.status}`);
    }

    const user: GitHubUser = await userRes.json();
    const events = eventsRes.ok ? await eventsRes.json() : [];

    const commits = Array.isArray(events)
      ? events.filter((e: { type: string }) => e.type === "PushEvent").reduce(
          (acc: number, e: { payload?: { commits?: unknown[] } }) =>
            acc + (e.payload?.commits?.length ?? 0),
          0
        )
      : 0;

    return NextResponse.json(
      { ...user, recent_commits: commits },
      {
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
      }
    );
  } catch (error) {
    console.error("GitHub user fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch user data" }, { status: 500 });
  }
}
