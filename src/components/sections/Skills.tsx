import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories, workStyle } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn>
          <SectionHeading eyebrow="Capacidades" title="Habilidades técnicas" />
        </FadeIn>

        <dl className="divide-y divide-border border-y border-border">
          {skillCategories.map((category, index) => (
            <FadeIn key={category.title} delay={0.03 * index}>
              <div className="grid gap-2 py-5 md:grid-cols-[13rem_1fr] md:gap-10">
                <dt className="text-sm font-semibold text-foreground">{category.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-1.5">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </FadeIn>
          ))}
          <FadeIn>
            <div className="grid gap-2 py-5 md:grid-cols-[13rem_1fr] md:gap-10">
              <dt className="text-sm font-semibold text-foreground">Forma de trabajo</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {workStyle.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </FadeIn>
        </dl>
      </div>
    </section>
  );
}
