import {
  listContributors,
  refreshContributors,
  refreshSupporters,
  type ContributorNames,
  type ContributorSources,
  type Directory,
  type Supporter,
} from "./directory";
import snapshot from "./directory-snapshot.json";

let directory: Promise<Directory> | undefined;

async function loadContributorNames(sources: ContributorSources): Promise<ContributorNames> {
  const names: ContributorNames = { ...snapshot.contributorNames };
  const token = import.meta.env.GITHUB_TOKEN;
  if (!token) return names;

  const accounts = listContributors(sources);
  const batchSize = 40;
  await Promise.allSettled(
    Array.from({ length: Math.ceil(accounts.length / batchSize) }, async (_, index) => {
      const batch = accounts.slice(index * batchSize, (index + 1) * batchSize);
      const fields = batch.map(
        ({ id, name }) => `u${id}: user(login: ${JSON.stringify(name)}) { databaseId name }`,
      );
      const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ query: `query { ${fields.join("\n")} }` }),
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) return;
      const { data } = (await response.json()) as {
        data?: Record<string, { databaseId: number; name: string | null } | null>;
      };

      for (const { id } of batch) {
        const profile = data?.[`u${id}`];
        if (profile?.databaseId !== id) continue;
        const name = profile.name?.trim();
        if (name) names[id] = name;
        else delete names[id];
      }
    }),
  );
  return names;
}

export function loadDirectory(): Promise<Directory> {
  directory ??= Promise.all([
    refreshContributors(snapshot.contributors).then(async (contributors) => ({
      contributors,
      contributorNames: await loadContributorNames(contributors),
    })),
    refreshSupporters(snapshot.supporters as Supporter[] | null),
  ]).then(([contributors, supporters]) => ({ ...contributors, supporters }));
  return directory;
}
