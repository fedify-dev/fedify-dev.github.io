import { projectIds, type ProjectId } from "./projects";

export interface AccountLink {
  name: string;
  url: string;
}

interface GitHubAccount extends AccountLink {
  id: number;
}

export interface Contributor extends GitHubAccount {
  projects: ProjectId[];
}

export type ContributorSources = Partial<Record<ProjectId, GitHubAccount[]>>;

export interface Directory {
  contributors: ContributorSources;
  supporters: AccountLink[] | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function request(
  url: string,
  options?: RequestInit,
): Promise<{ data: unknown; next: boolean }> {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`Directory request failed (${response.status})`);
  const data: unknown = await response.json();
  return { data, next: (response.headers.get("link") ?? "").includes('rel="next"') };
}

async function fetchContributors(project: ProjectId): Promise<GitHubAccount[]> {
  const accounts: GitHubAccount[] = [];
  for (let page = 1; ; page++) {
    const { data, next } = await request(
      `https://api.github.com/repos/fedify-dev/${project}/contributors?per_page=100&page=${page}`,
    );
    if (!Array.isArray(data)) throw new Error("Unexpected GitHub response");

    for (const account of data as unknown[]) {
      if (
        !isRecord(account) ||
        typeof account.login !== "string" ||
        typeof account.id !== "number" ||
        typeof account.type !== "string"
      ) {
        throw new Error("Unexpected GitHub contributor");
      }
      if (account.type === "User" && /^[\da-z-]+$/i.test(account.login)) {
        accounts.push({
          id: account.id,
          name: account.login,
          url: `https://github.com/${account.login}`,
        });
      }
    }
    if (!next && data.length < 100) return accounts;
  }
}

export async function refreshContributors(
  previous: ContributorSources,
): Promise<ContributorSources> {
  const sources = await Promise.allSettled(projectIds.map(fetchContributors));
  const merged = { ...previous };
  for (const [index, result] of sources.entries()) {
    if (result.status === "fulfilled") merged[projectIds[index]] = result.value;
  }
  return merged;
}

export function listContributors(sources: ContributorSources): Contributor[] {
  const contributors = new Map<number, Contributor>();
  for (const project of projectIds) {
    for (const account of sources[project] ?? []) {
      const existing = contributors.get(account.id);
      if (!existing) {
        contributors.set(account.id, { ...account, projects: [project] });
      } else if (!existing.projects.includes(project)) {
        existing.projects.push(project);
      }
    }
  }
  return [...contributors.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
}

const supporterQuery = `
  query Supporters($offset: Int!) {
    account(slug: "fedify") {
      members(role: [BACKER], limit: 100, offset: $offset) {
        totalCount
        nodes { account { slug name isIncognito hasPublicProfile } }
      }
    }
  }
`;

async function fetchSupporters(): Promise<AccountLink[]> {
  const supporters = new Map<string, AccountLink>();
  for (let offset = 0; ;) {
    const { data } = await request("https://api.opencollective.com/graphql/v2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: supporterQuery, variables: { offset } }),
    });
    if (!isRecord(data) || data.errors || !isRecord(data.data) || !isRecord(data.data.account)) {
      throw new Error("Unexpected Open Collective response");
    }
    const { members } = data.data.account;
    if (
      !isRecord(members) ||
      !Array.isArray(members.nodes) ||
      typeof members.totalCount !== "number"
    ) {
      throw new Error("Unexpected Open Collective members");
    }

    for (const node of members.nodes as unknown[]) {
      if (!isRecord(node) || !isRecord(node.account)) continue;
      const { slug, name, isIncognito, hasPublicProfile } = node.account;
      if (
        isIncognito === false &&
        hasPublicProfile === true &&
        typeof slug === "string" &&
        /^[\da-z-]+$/i.test(slug) &&
        typeof name === "string" &&
        name.trim().length > 0 &&
        !/^(guest|incognito|anonymous)(?:\b|_)/i.test(slug) &&
        !/^(guest|anonymous|incognito)$/i.test(name.trim())
      ) {
        supporters.set(slug, { name, url: `https://opencollective.com/${slug}` });
      }
    }
    offset += members.nodes.length;
    if (offset >= members.totalCount) {
      return [...supporters.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
    }
    if (members.nodes.length === 0) throw new Error("Incomplete Open Collective member list");
  }
}

export async function refreshSupporters(
  previous: AccountLink[] | null,
): Promise<AccountLink[] | null> {
  try {
    return await fetchSupporters();
  } catch {
    return previous;
  }
}
