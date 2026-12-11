import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-surface-alt py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn>
          <SectionHeading eyebrow="Perfil" title="Sobre mí" />
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            {profile.about.map((paragraph, index) => (
              <FadeIn key={paragraph} delay={0.06 * index}>
                <p className="text-base leading-relaxed text-muted sm:text-lg">{paragraph}</p>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.1}>
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Educación
              </h3>
              <ul className="mt-4 space-y-4">
                {profile.education.map((item) => (
                  <li key={item.title}>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.place}
                      {item.period ? ` · ${item.period}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-sm text-muted">
                <span className="font-medium text-foreground">Idiomas: </span>
                {profile.languages}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
