import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 bg-surface-alt py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn>
          <SectionHeading eyebrow="Selección" title="Proyectos destacados" />
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={0.05 * (index % 2)} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/60">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {project.context}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
