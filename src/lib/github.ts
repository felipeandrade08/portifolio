import { cacheLife } from "next/cache";
import { site } from "@/data/site";

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  pushedAt: string;
};

export type GitHubData = {
  publicRepos: number;
  followers: number;
  since: string;
  languages: { name: string; count: number }[];
  recent: Repo[];
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  fork: boolean;
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-felipeandrade08",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

/** Dados públicos do GitHub, guardados em cache por algumas horas. Retorna null se a API falhar. */
export async function getGitHubData(): Promise<GitHubData | null> {
  "use cache";
  cacheLife("hours");

  try {
    const base = `https://api.github.com/users/${site.githubUser}`;
    const [userRes, reposRes] = await Promise.all([
      fetch(base, { headers }),
      fetch(`${base}/repos?per_page=100&sort=pushed`, { headers }),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;

    const user = (await userRes.json()) as { public_repos: number; followers: number; created_at: string };
    // Ignora forks e o repositório do README do perfil, que não é um projeto
    const repos = ((await reposRes.json()) as ApiRepo[]).filter((r) => !r.fork && r.name !== site.githubUser);

    const counts = new Map<string, number>();
    for (const r of repos) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    const languages = [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const recent = repos.slice(0, 6).map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      language: r.language,
      pushedAt: r.pushed_at,
    }));

    return {
      publicRepos: user.public_repos,
      followers: user.followers,
      since: user.created_at,
      languages,
      recent,
    };
  } catch {
    return null;
  }
}
