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
  displayName?: string;
}

export type ContributorSources = Partial<Record<ProjectId, GitHubAccount[]>>;
export type ContributorNames = Record<number, string>;

export const supporterTiers = [
  "corporate-sponsor",
  "sponsors",
  "supporter",
  "backers",
  "other",
] as const;
export type SupporterTier = (typeof supporterTiers)[number];

export interface Supporter extends AccountLink {
  tier: SupporterTier;
  image?: string;
  website?: string;
}

export interface Directory {
  contributors: ContributorSources;
  contributorNames: ContributorNames;
  supporters: Supporter[] | null;
}

export function githubAvatar(id: number, size: number): string {
  return `https://avatars.githubusercontent.com/u/${id}?s=${size}&v=4`;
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

export function listContributors(
  sources: ContributorSources,
  names: ContributorNames = {},
): Contributor[] {
  const contributors = new Map<number, Contributor>();
  for (const project of projectIds) {
    for (const account of sources[project] ?? []) {
      const existing = contributors.get(account.id);
      if (!existing) {
        const displayName = names[account.id];
        contributors.set(account.id, {
          ...account,
          projects: [project],
          displayName:
            displayName?.replace(/^@/, "").toLowerCase() === account.name.toLowerCase()
              ? undefined
              : displayName,
        });
      } else if (!existing.projects.includes(project)) {
        existing.projects.push(project);
      }
    }
  }
  return [...contributors.values()].sort((a, b) =>
    (a.displayName ?? a.name).localeCompare(b.displayName ?? b.name, "en"),
  );
}

const supporterQuery = `
  query Supporters($offset: Int!) {
    account(slug: "fedify") {
      members(role: [BACKER], limit: 100, offset: $offset) {
        totalCount
        nodes {
          tier { slug }
          account {
            slug name imageUrl isIncognito hasPublicProfile
            socialLinks { type url }
          }
        }
      }
    }
  }
`;

function publicWebsite(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  try {
    const url = new URL(value);
    if ((url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return;
  }
}

async function fetchLegacySupporterWebsites(): Promise<Map<string, string>> {
  const { data } = await request("https://opencollective.com/fedify/members/all.json");
  if (!Array.isArray(data)) throw new Error("Unexpected Open Collective member list");
  const websites = new Map<string, string>();
  for (const member of data as unknown[]) {
    if (!isRecord(member) || member.role !== "BACKER" || typeof member.profile !== "string")
      continue;
    const website = publicWebsite(member.website);
    if (website) websites.set(member.profile.replace(/\/$/, ""), website);
  }
  return websites;
}

async function fetchSupporters(previous: Supporter[] | null): Promise<Supporter[]> {
  const supporters = new Map<string, Supporter>();
  // Older profile websites may only appear in the public legacy endpoint.
  const legacyWebsites = fetchLegacySupporterWebsites().catch(() => null);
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
      const { slug, name, imageUrl, isIncognito, hasPublicProfile, socialLinks } = node.account;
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
        const tierSlug = isRecord(node.tier) ? node.tier.slug : undefined;
        const tier = supporterTiers.find((value) => value === tierSlug) ?? "other";
        const existing = supporters.get(slug);
        if (existing && supporterTiers.indexOf(existing.tier) <= supporterTiers.indexOf(tier)) {
          continue;
        }
        const image =
          (tier === "corporate-sponsor" || tier === "sponsors") &&
          typeof imageUrl === "string" &&
          /^https:\/\/images\.opencollective\.com\//.test(imageUrl)
            ? imageUrl
            : undefined;
        const website = Array.isArray(socialLinks)
          ? (socialLinks as unknown[])
              .map((link) =>
                isRecord(link) && link.type === "WEBSITE" ? publicWebsite(link.url) : undefined,
              )
              .find(Boolean)
          : undefined;
        supporters.set(slug, {
          name: name.trim(),
          url: `https://opencollective.com/${slug}`,
          tier,
          image,
          website,
        });
      }
    }
    offset += members.nodes.length;
    if (offset >= members.totalCount) {
      const websites =
        (await legacyWebsites) ??
        new Map(previous?.map((account) => [account.url, account.website]));
      return [...supporters.values()]
        .map((account) => ({ ...account, website: account.website ?? websites.get(account.url) }))
        .sort((a, b) => a.name.localeCompare(b.name, "en"));
    }
    if (members.nodes.length === 0) throw new Error("Incomplete Open Collective member list");
  }
}

export async function refreshSupporters(previous: Supporter[] | null): Promise<Supporter[] | null> {
  try {
    return await fetchSupporters(previous);
  } catch {
    return previous;
  }
}
