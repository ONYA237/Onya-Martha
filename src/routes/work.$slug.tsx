import { createFileRoute, Link } from "@tanstack/react-router";
import { projectDetails } from "@/data/projects";
import { featuredProjects } from "@/data/featured";
import AfricoreCaseStudy from "@/components/project/africore";
import TrashnodeyCaseStudy from "@/components/project/trashnodey";
import YummyCaseStudy from "@/components/project/yummy";
import NjongaCaseStudy from "@/components/project/njonga";

function RenderMedia({ src, label, alt, className }: { src?: string; label: string; alt?: string; className?: string }) {
  if (src) {
    // Check if it's a video file
    if (src.toLowerCase().endsWith('.mp4') || src.toLowerCase().endsWith('.webm') || src.toLowerCase().endsWith('.mov')) {
      return (
        <video 
          src={src} 
          controls 
          className={className} 
          aria-label={label}
          style={{ width: '100%', height: 'auto' }}
        />
      );
    }
    // Otherwise render as image
    return <img src={src} alt={alt ?? label} className={className} />;
  }

  return (
    <div className={`${className ?? ""} flex items-center justify-center bg-[#ffffff] text-[#475569]`} role="img" aria-label={label}>
      <div className="text-center p-8">
        <div className="mb-2 text-sm uppercase tracking-[0.12em] text-[#2563eb]">Placeholder</div>
        <div className="font-display text-lg font-semibold">{label}</div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/work/$slug")({
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { slug } = Route.useParams();
  const project = projectDetails[slug];

  const featured = featuredProjects.find((f) => f.slug === slug);
  const ProjectCaseStudy =
    slug === "africore"
      ? AfricoreCaseStudy
      : slug === "trashnodey"
        ? TrashnodeyCaseStudy
        : slug === "yummy"
          ? YummyCaseStudy
          : NjongaCaseStudy;

  if (slug === "africore") {
    return (
      <ProjectCaseStudy
        src={project.image || featured?.image}
        label={project.assetSlots?.hero ?? `${project.slug}/hero`}
        alt={project.title}
      />
    );
  }

  if (slug === "yummy") {
    return (
      <ProjectCaseStudy
        src={project.image || featured?.image}
        label={project.assetSlots?.hero ?? `${project.slug}/hero`}
        alt={project.title}
      />
    );
  }

  if (slug === "trashnodey") {
    return (
      <ProjectCaseStudy
        src={project.image || featured?.image}
        label={project.assetSlots?.hero ?? `${project.slug}/hero`}
        alt={project.title}
      />
    );
  }

  // Simple single-image case studies: display the full Behance artwork as-is
  const simpleCaseStudies: string[] = [];
  const behanceLinks: Record<string, string> = {
    "trashnodey": "https://www.behance.net/gallery/230145183/Trashnodey",
  };

  // If the slug matches a featured project but has no full detail yet,
  // render a simple skeleton using the featured project's summary fields.
  if (!project) {
    const featured = featuredProjects.find((f) => f.slug === slug);
  const ProjectCaseStudy =
    slug === "africore"
      ? AfricoreCaseStudy
      : slug === "trashnodey"
        ? TrashnodeyCaseStudy
        : slug === "yummy"
          ? YummyCaseStudy
          : NjongaCaseStudy;
    if (featured) {
      return (
        <div className="min-h-screen bg-[#ffffff] text-[#0f172a]">
          <div className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12">
            <div className="mb-8 flex items-center justify-between">
              <Link to="/work" className="label-mono text-sm text-[#475569] transition hover:text-slate-900">
                ← Back to my work
              </Link>
              <span className="label-mono text-[11px] uppercase tracking-[0.18em] text-[#2563eb]">Featured case study</span>
            </div>

            <header className="pt-2 md:pt-6">
              <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="label-mono text-[11px] uppercase tracking-[0.18em] text-[#2563eb]">{featured.index}</p>
                  <h1 className="mt-3 max-w-4xl font-display text-[3.2rem] leading-[0.92] tracking-[-0.06em] md:text-[6.4rem]">
                    {featured.title || "Untitled"}
                  </h1>
                </div>

                <div className="max-w-md text-sm leading-relaxed text-[#475569] md:text-right">
                  {featured.blurb || "Case study coming soon."}
                </div>
              </div>
            </header>

            <div className="mt-8">
              <img src={featured.image} alt={featured.title} className="w-full max-h-140 object-contain mx-auto block" />
            </div>

            <div className="mt-6 text-sm text-[#475569]">This featured case study is a placeholder. Full details will be added later.</div>
          </div>

          {project.liveUrl && (
            <div className="mb-4 md:text-right">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#2563eb] px-4 py-2 text-sm font-medium text-[#2563eb]">
                Live site ↗
              </a>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#ffffff] px-6 text-[#0f172a]">
        <div className="text-center">
          <p className="label-mono text-[#2563eb]">Project not found</p>
          <h1 className="mt-4 font-display text-4xl font-semibold">This case study is unavailable.</h1>
          <Link
            to="/work"
            className="mt-8 inline-flex items-center rounded-full bg-[#2563eb] px-6 py-3 text-sm font-medium text-[#ffffff]"
          >
            Back to my work
          </Link>
        </div>
      </div>
    );
  }

  if (simpleCaseStudies.includes(slug)) {
    const heroSrc = project.assetSlots?.hero ?? project.image;
    return (
      <div className="min-h-screen bg-[#ffffff] text-[#0f172a]">
        <div className="mx-auto px-5 py-8 md:px-10 md:py-12">
          <div className="mb-8 flex items-center justify-between">
            <Link to="/work" className="label-mono text-sm text-[#475569] transition hover:text-slate-900">
              ← Back to my work
            </Link>
          </div>

          <header className="pt-2 md:pt-6">
            <div className="mb-4">
              <p className="label-mono text-[11px] uppercase tracking-[0.18em] text-[#2563eb]">{project.discipline}</p>
              <h1 className="mt-2 font-display text-4xl tracking-tight">{project.title}</h1>
            </div>
          </header>

          <main className="mt-8">
            <div className="mx-auto" style={{ width: 'min(95vw, 1400px)' }}>
              <ProjectCaseStudy
                src={heroSrc}
                label={project.assetSlots?.hero ?? `${project.slug}/hero`}
                alt={project.title}
                className="w-full h-auto object-contain block"
              />
            </div>

            <div className="mt-6 text-sm text-[#475569]">
              <a href={behanceLinks[slug] ?? '#'} target="_blank" rel="noopener noreferrer" className="underline">
                View full case study on Behance ↗
              </a>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const projectOrder = Object.keys(projectDetails);
  const currentIndex = projectOrder.indexOf(slug);
  const nextProjectSlug = projectOrder[(currentIndex + 1) % projectOrder.length];
  const nextProject = projectDetails[nextProjectSlug];

  const sectionLinks = [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "Problem" },
    { id: "process", label: "Process" },
    { id: "final-design", label: "Final design" },
    { id: "impact", label: "Impact" },
    { id: "learnings", label: "Learnings" },
  ];

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#0f172a]">
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-10 md:py-12">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/work" className="label-mono text-sm text-[#475569] transition hover:text-slate-900">
            ← Back to my work
          </Link>
          <span className="label-mono text-[11px] uppercase tracking-[0.18em] text-[#2563eb]">Case study</span>
        </div>

        <header className="pt-2 md:pt-6">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-mono text-[11px] uppercase tracking-[0.18em] text-[#2563eb]">{project.year}</p>
              <h1 className="mt-3 max-w-4xl font-display text-[3.2rem] leading-[0.92] tracking-[-0.06em] md:text-[6.4rem]">
                {project.title}
              </h1>
            </div>

            <div className="max-w-md text-sm leading-relaxed text-[#475569] md:text-right">
              {project.summary}
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {project.keywords.map((tag) => (
              <span
                key={tag}
                className="label-mono rounded-full border border-slate-200 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#334155]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6 text-sm text-[#334155]">
            <div>
              <span className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Role</span>
              <div className="mt-2">{project.discipline}</div>
            </div>
            <div className="h-4 w-px bg-white/15" />
            <div>
              <span className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Focus</span>
              <div className="mt-2">{project.results[1]?.value ?? "Product strategy"}</div>
            </div>
            <div className="h-4 w-px bg-white/15" />
            <div>
              <span className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Impact</span>
              <div className="mt-2">{project.impact}</div>
            </div>
          </div>
        </header>

            <div className="mt-8">
              <ProjectCaseStudy
                src={project.image || featured?.image}
                label={project.assetSlots?.hero ?? `${project.slug}/hero`}
                alt={project.title}
                className="w-full max-h-140 object-contain mx-auto block"
              />
            </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="mb-4 label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Contents</div>
            <ul className="space-y-2 text-sm text-[#475569]">
              {sectionLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="inline-flex items-center gap-2 transition hover:text-slate-900">
                    <span className="text-[#2563eb]">•</span>
                    {link.label}
                  </a>
                </li>
              ))}
              {project.deliverables.length > 0 && (
                <li>
                  <a href="#deliverables" className="inline-flex items-center gap-2 transition hover:text-slate-900">
                    <span className="text-[#2563eb]">•</span>
                    Deliverables
                  </a>
                </li>
              )}
            </ul>
          </aside>

          <main className="space-y-14 md:space-y-20">
            <section id="overview" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">1. Project overview</p>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#334155]">{project.overview}</p>
            </section>

            {project.assets?.wireframes && project.assets.wireframes.length > 0 ? (
              <section className="scroll-mt-24 border-t border-slate-200 pt-8">
                <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Wireframes</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.assets.wireframes.map((image, index) => (
                    <div key={`${image}-${index}`}> 
                      <RenderMedia src={image} label={`${project.slug}/wireframes-${index + 1}`} alt={`${project.title} wireframe ${index + 1}`} className="w-full object-contain mx-auto block" />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <section id="challenge" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">2. Problem & context</p>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#334155]">{project.challenge}</p>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569]">{project.context}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.goals.map((goal) => (
                  <span key={goal} className="rounded-full border border-slate-200 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#334155]">
                    {goal}
                  </span>
                ))}
              </div>
                {project.assets?.problem ? (
                <div className="mt-6">
                  <RenderMedia
                    src={project.assets.problem}
                    label={project.assetSlots?.problem ?? `${project.slug}/problem`}
                    alt={`${project.title} problem`}
                    className="w-full max-h-95 object-contain mx-auto block"
                  />
                </div>
              ) : null}
            </section>

            {project.assets?.informationArchitecture ? (
              <section className="scroll-mt-24 border-t border-slate-200 pt-8">
                <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Information architecture</p>
                <div className="mt-6">
                  <RenderMedia
                    src={project.assets.informationArchitecture}
                    label={project.assetSlots?.informationArchitecture ?? `${project.slug}/information-architecture`}
                    alt={`${project.title} information architecture`}
                    className="w-full max-h-105 object-contain mx-auto block"
                  />
                </div>
              </section>
            ) : null}

            <section className="border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">3. Design approach</p>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#334155]">{project.solution}</p>
            </section>

            <section id="process" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">4. UX design process</p>
              <div className="mt-7 space-y-8">
                {project.process.map((step, index) => (
                  <div key={step.title} className="border-b border-slate-200 pb-6">
                    <div className="grid gap-3 md:grid-cols-[90px_1fr] md:gap-8">
                      <div className="label-mono text-[11px] uppercase tracking-[0.18em] text-[#2563eb]">
                        0{index + 1}
                      </div>
                      <div>
                        <h3 className="font-display text-2xl tracking-[-0.04em] text-slate-900">{step.title}</h3>
                        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#475569]">{step.text}</p>
                      </div>
                    </div>

                    {(
                      <div className="mt-5">
                        <RenderMedia
                          src={step.image}
                          label={project.assetSlots?.process?.[index] ?? `${project.slug}/process-${index + 1}`}
                          alt={`${project.title} ${step.title}`}
                          className="w-full max-h-85 object-contain mx-auto block"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section id="final-design" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">5. Final design</p>
              <div className="mt-6">
                <RenderMedia src={project.image} label={project.assetSlots?.finalDesign ?? `${project.slug}/final-design`} alt={project.title} className="w-full max-h-105 object-contain mx-auto block" />
              </div>
              {project.assets?.finalDesign && project.assets.finalDesign.length > 0 ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.assets.finalDesign.map((image, index) => (
                    <div key={`${image}-${index}`}>
                      <RenderMedia src={image} label={project.assetSlots?.finalDesign?.[index] ?? `${project.slug}/final-design-${index + 1}`} alt={`${project.title} final ${index + 1}`} className="w-full object-contain" />
                    </div>
                  ))}
                </div>
              ) : project.gallery && project.gallery.length > 0 ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((image, index) => (
                    <div key={`${image}-${index}`}>
                      <RenderMedia src={image} label={project.assetSlots?.gallery?.[index] ?? `${project.slug}/gallery-${index + 1}`} alt={`${project.title} detail ${index + 1}`} className="w-full object-contain" />
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            <section id="impact" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">6. Impact</p>
              <div className="mt-5 flex flex-wrap gap-6 text-sm text-[#334155]">
                {project.results.map((stat) => (
                  <div key={stat.label}>
                    <span className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">{stat.label}</span>
                    <div className="mt-2 text-base text-slate-900">{stat.value}</div>
                  </div>
                ))}
              </div>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#334155]">{project.outcome}</p>
            </section>

            <section id="deliverables" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Deliverables</p>
              <ul className="mt-5 space-y-3 text-base text-[#334155]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="learnings" className="scroll-mt-24 border-t border-slate-200 pt-8">
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">7. Learnings</p>
              <ul className="mt-5 space-y-3 text-base text-[#334155]">
                {project.learnings.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </main>
        </div>

        {project.liveUrl && (
          <div className="mt-20 border-t border-slate-200 pt-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Live website</p>
                <div className="mt-2 text-2xl font-display tracking-tighter text-slate-900 md:text-4xl">{project.title}</div>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#2563eb] bg-[#2563eb] px-6 py-3 text-sm font-medium text-[#ffffff] transition hover:opacity-90"
              >
                View live website ↗
              </a>
            </div>
          </div>
        )}

        <div className="mt-20 border-t border-slate-200 pt-8">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="label-mono text-[10px] uppercase tracking-[0.18em] text-[#2563eb]">Next project</p>
              <div className="mt-2 text-2xl font-display tracking-tighter text-slate-900 md:text-4xl">{nextProject.title}</div>
            </div>

            <Link
              to="/work/$slug"
              params={{ slug: nextProjectSlug }}
              className="inline-flex items-center justify-center rounded-full border border-[#2563eb] bg-[#2563eb] px-6 py-3 text-sm font-medium text-[#ffffff] transition hover:opacity-90"
            >
              View next →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}