import { Project } from "../projects/types";
import { africoreFeatured } from "../projects/africore";
import { trashnodeyFeatured } from "../projects/trashnodey";
import { yummyFeatured } from "../projects/yummy";
import { njongaFeatured } from "../projects/njonga";

export const featuredProjects: Project[] = [
  africoreFeatured,
  trashnodeyFeatured,
  yummyFeatured,
  njongaFeatured,
];

export type { Project };

export default featuredProjects;

const __assetMap = import.meta.glob("/src/assets/projects/**", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

for (const featured of featuredProjects) {
  if (featured.image) continue;

  const heroKey = Object.keys(__assetMap).find((key) =>
    key.startsWith(`/src/assets/projects/${featured.slug}/hero/`),
  );
  if (heroKey) featured.image = __assetMap[heroKey];
}
