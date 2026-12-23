import { ProjectDetail, Project } from "./types";
import { africoreFeatured, africoreDetail } from "./africore";
import { yummyFeatured, yummyDetail } from "./yummy";
import { trashnodeyFeatured, trashnodeyDetail } from "./trashnodey";
import { njongaFeatured, njongaDetail } from "./njonga";

export const featuredProjects: Project[] = [
  africoreFeatured,
  trashnodeyFeatured,
  yummyFeatured,
  njongaFeatured,
];

export const archiveProjects = [];

export const projectDetails: Record<string, ProjectDetail> = {
  africore: africoreDetail,
  trashnodey: trashnodeyDetail,
  yummy: yummyDetail,
  njonga: njongaDetail,
};

const __assetMap = import.meta.glob("/src/assets/projects/**", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

for (const [slug, detail] of Object.entries(projectDetails)) {
  const assetRoot = `/src/assets/projects/${slug}`;
  const heroKey = Object.keys(__assetMap).find((key) =>
    key.startsWith(`${assetRoot}/hero/`),
  );

  if (heroKey && !detail.image) {
    detail.image = __assetMap[heroKey];
  }

  const featured = featuredProjects.find((project) => project.slug === slug);
  if (featured && !featured.image && heroKey) {
    featured.image = __assetMap[heroKey];
  }

  if (detail.process?.length) {
    detail.process = detail.process.map((step, index) => {
      if (step.image) return step;

      const processDir = `${assetRoot}/process-${String(index + 1).padStart(2, "0")}/`;
      const processKey = Object.keys(__assetMap).find((key) =>
        key.startsWith(processDir),
      );
      return processKey ? { ...step, image: __assetMap[processKey] } : step;
    });
  }

  detail.assets = detail.assets ?? {};

  const problemKey = Object.keys(__assetMap).find((key) =>
    key.startsWith(`${assetRoot}/problem/`),
  );
  if (problemKey && !detail.assets.problem) {
    detail.assets.problem = __assetMap[problemKey];
  }

  const informationArchitectureKey = Object.keys(__assetMap).find((key) =>
    key.startsWith(`${assetRoot}/information-architecture/`),
  );
  if (informationArchitectureKey && !detail.assets.informationArchitecture) {
    detail.assets.informationArchitecture =
      __assetMap[informationArchitectureKey];
  }

  const wireframeKeys = Object.keys(__assetMap).filter((key) =>
    key.startsWith(`${assetRoot}/wireframes/`),
  );
  if (wireframeKeys.length && !detail.assets.wireframes) {
    detail.assets.wireframes = wireframeKeys.map((key) => __assetMap[key]);
  }

  const finalKeys = Object.keys(__assetMap).filter((key) =>
    key.startsWith(`${assetRoot}/final-design/`),
  );
  if (finalKeys.length && !detail.assets.finalDesign?.length) {
    detail.assets.finalDesign = finalKeys.map((key) => __assetMap[key]);
  }

  const processKeys = Object.keys(__assetMap).filter((key) =>
    key.startsWith(`${assetRoot}/process-`),
  );
  if (processKeys.length && !detail.assets.process?.length) {
    detail.assets.process = processKeys.map((key) => __assetMap[key]);
  }
}

export const projects = Object.values(projectDetails);

export type { Project, ProjectDetail } from "./types";
