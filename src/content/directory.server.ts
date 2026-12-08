import { refreshContributors, refreshSupporters, type Directory } from "./directory";
import snapshot from "./directory-snapshot.json";

let directory: Promise<Directory> | undefined;

export function loadDirectory(): Promise<Directory> {
  directory ??= Promise.all([
    refreshContributors(snapshot.contributors),
    refreshSupporters(snapshot.supporters),
  ]).then(([contributors, supporters]) => ({ contributors, supporters }));
  return directory;
}
