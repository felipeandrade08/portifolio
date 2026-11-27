import { Reveal } from "./Reveal";

export function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle: string }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="font-mono text-xs tracking-[0.2em] text-cyan">{index}</p>
      <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
        {title}
        <span className="block text-muted">{subtitle}</span>
      </h2>
    </Reveal>
  );
}
