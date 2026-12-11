import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn>
          <SectionHeading eyebrow="Carrera" title="Experiencia" />
        </FadeIn>

        <ol className="divide-y divide-border border-y border-border">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <FadeIn>
                <article className="grid gap-4 py-8 md:grid-cols-[13rem_1fr] md:gap-10">
                  <header>
                    <p className="font-mono text-xs text-accent">{job.period}</p>
                    <p className="mt-1 text-xs text-subtle">{job.location}</p>
                  </header>

                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      {job.role} <span className="font-normal text-muted">— {job.company}</span>
                    </h3>
                    {job.summary ? (
                      <p className="mt-1 text-sm italic text-subtle">{job.summary}</p>
                    ) : null}

                    <ul className="mt-4 space-y-2.5">
                      {job.highlights.map((item) => (
                        <li
                          key={item.lead}
                          className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-accent sm:text-[0.95rem]"
                        >
                          <strong className="font-semibold text-foreground">{item.lead}</strong>{" "}
                          {item.text}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                      {job.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
