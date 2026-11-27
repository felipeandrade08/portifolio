import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          Projetado e desenvolvido por <strong className="text-text">{site.name}</strong>.
        </p>
        <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS · Motion · Vercel</p>
      </div>
    </footer>
  );
}
