import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/About";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { GitHubSection, GitHubSkeleton } from "@/components/GitHubSection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IntroLoader } from "@/components/IntroLoader";
import { Projects } from "@/components/Projects";
import { Reveal } from "@/components/Reveal";
import { Resume } from "@/components/Resume";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { SectionHeading } from "@/components/SectionHeading";
import { Stack } from "@/components/Stack";
import { TechMarquee } from "@/components/TechMarquee";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-text focus:px-4 focus:py-2 focus:text-bg">
        Pular para o conteúdo
      </a>
      <IntroLoader />
      <Header />
      <CommandPalette />
      <CustomCursor />
      <main id="conteudo">
        <Hero />
        <TechMarquee />
        <About />
        <Stack />

        <section id="projetos" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <SectionHeading index="03 / PROJETOS" title="Produtos reais." subtitle="Problemas reais, soluções no ar." />
          <Projects />
        </section>

        <section id="curriculo" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
            <SectionHeading index="04 / CURRÍCULO" title="Minha trajetória." subtitle="Veja, baixe ou imprima." />
            <Resume />
          </div>
        </section>

        <section id="github" className="border-y border-line bg-surface/30">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
            <SectionHeading index="05 / GITHUB AO VIVO" title="O que ando construindo." subtitle="Dados direto da API do GitHub." />
            <Suspense fallback={<GitHubSkeleton />}>
              <GitHubSection />
            </Suspense>
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading index="06 / CONTATO" title="Tem uma vaga ou ideia?" subtitle="Vamos conversar." />
              <Reveal className="-mt-4 space-y-4 text-muted">
                <p className="leading-relaxed">Estou em busca de estágio em TI e aberto a boas conversas sobre tecnologia. Respondo rápido.</p>
                <div className="flex flex-col gap-3 pt-2">
                  <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-2 font-semibold text-text hover:text-cyan">
                    {site.email} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-text hover:text-cyan">
                    LinkedIn <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                  <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-text hover:text-cyan">
                    GitHub <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
