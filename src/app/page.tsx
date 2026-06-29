import HomeClient from "@/components/HomeClient";
import type { GitHubRepo, GitHubUser } from "@/lib/types";

const GITHUB_API = "https://api.github.com";

function githubHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchGitHubData(): Promise<{ repos: GitHubRepo[]; user: GitHubUser | null }> {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "your-username";

  try {
    const [reposRes, userRes] = await Promise.allSettled([
      fetch(`${GITHUB_API}/users/${username}/repos?sort=updated&per_page=100&type=owner`, {
        headers: githubHeaders(),
        next: { revalidate: 3600 },
      }),
      fetch(`${GITHUB_API}/users/${username}`, {
        headers: githubHeaders(),
        next: { revalidate: 3600 },
      }),
    ]);

    const rawRepos: GitHubRepo[] =
      reposRes.status === "fulfilled" && reposRes.value.ok
        ? await reposRes.value.json()
        : [];

    const user: GitHubUser | null =
      userRes.status === "fulfilled" && userRes.value.ok
        ? await userRes.value.json()
        : null;

    const repos = Array.isArray(rawRepos)
      ? rawRepos
          .filter((r) => !r.fork)
          .map((r) => ({ ...r, image: `https://opengraph.githubassets.com/1/${r.full_name}` }))
      : [];

    return { repos, user };
  } catch {
    return { repos: [], user: null };
  }
}

export default async function Home() {
  const { repos, user } = await fetchGitHubData();
  return <HomeClient repos={repos} user={user} />;
}
