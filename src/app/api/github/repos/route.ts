import { NextResponse } from "next/server";
import type { GitHubRepo } from "@/lib/types";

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
    const response = await fetch(
      `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=100&type=owner`,
      {
        headers: getHeaders(),
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const repos: GitHubRepo[] = await response.json();

    // Filter out forks and add image URLs
    const filtered = repos
      .filter((r) => !r.fork)
      .map((r) => ({
        ...r,
        image: `https://opengraph.githubassets.com/1/${r.full_name}`,
      }));

    return NextResponse.json(filtered, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
    });
  } catch (error) {
    console.error("GitHub repos fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch repositories" }, { status: 500 });
  }
}
