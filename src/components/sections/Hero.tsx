import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { profile } from "@/data/profile";
import { ArrowDown, Download, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="border-b border-border pt-16" aria-labelledby="hero-name">
      <div className="mx-auto max-w-5xl px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="order-2 md:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Disponible para nuevas oportunidades
            </span>

            <h1
              id="hero-name"
              className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-accent sm:text-xl">
              {profile.role} <span className="text-subtle">·</span> {profile.tagline}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.headline}
            </p>

            <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-subtle">
              <MapPin className="size-4" strokeWidth={1.75} />
              {profile.location}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={profile.cvUrl} download>
                Descargar CV
                <Download className="size-4" />
              </Button>
              <Button href="#experience" variant="secondary">
                Ver experiencia
                <ArrowDown className="size-4" />
              </Button>
              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <LinkedinIcon className="size-4" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <GithubIcon className="size-4" />
                </a>
              </div>
            </div>
          </div>

          <Avatar className="order-1 w-40 sm:w-48 md:order-2 md:w-60" />
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-surface p-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs leading-snug text-muted sm:text-sm">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
