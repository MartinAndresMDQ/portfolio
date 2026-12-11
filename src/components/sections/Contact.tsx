import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { profile } from "@/data/profile";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

const channels = [
  {
    href: `mailto:${profile.email}`,
    label: "Email",
    value: profile.email,
    icon: <Mail className="size-4" strokeWidth={1.75} />,
    external: false,
  },
  {
    href: profile.whatsapp,
    label: "WhatsApp",
    value: profile.phone,
    icon: <MessageCircle className="size-4" strokeWidth={1.75} />,
    external: true,
  },
  {
    href: profile.linkedin,
    label: "LinkedIn",
    value: "in/martin-lencina",
    icon: <LinkedinIcon className="size-4" />,
    external: true,
  },
  {
    href: profile.github,
    label: "GitHub",
    value: "MartinAndresMDQ",
    icon: <GithubIcon className="size-4" />,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border bg-surface-alt py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <FadeIn>
          <SectionHeading eyebrow="Hablemos" title="Contacto" className="mb-4" />
          <p className="mb-10 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            ¿Tenés un desafío en el que un error cuesta caro? Conversemos.
          </p>
        </FadeIn>

        <ul className="grid gap-3 sm:grid-cols-2">
          {channels.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/60"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-subtle">{item.label}</span>
                  <span className="block truncate text-sm font-medium text-foreground">
                    {item.value}
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
