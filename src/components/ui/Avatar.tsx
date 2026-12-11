import { profile } from "@/data/profile";
import { existsSync } from "node:fs";
import path from "node:path";

const candidates = ["profile.jpg", "profile.jpeg", "profile.png", "profile.webp"];

/**
 * Foto de perfil. Si existe `public/profile.(jpg|jpeg|png|webp)` la usa;
 * si no, muestra las iniciales. Se resuelve en build (server component).
 */
export function Avatar({ className = "" }: { className?: string }) {
  const file = candidates.find((name) => existsSync(path.join(process.cwd(), "public", name)));

  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface-alt ${className}`}
    >
      {file ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${profile.basePath}/${file}`}
          alt={`Foto de ${profile.name}`}
          className="size-full object-cover"
          width={480}
          height={480}
          fetchPriority="high"
        />
      ) : (
        <div
          className="flex size-full items-center justify-center bg-accent-soft font-mono text-6xl font-medium text-accent"
          aria-hidden
        >
          {profile.initials}
        </div>
      )}
    </div>
  );
}
