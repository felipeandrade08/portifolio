import { Code2, Layers, Rocket, Search } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";
import { ScrollHighlight } from "./fx/ScrollHighlight";

const principles = [
  { icon: Rocket, title: "Projetos de verdade", text: "Coloco no ar o que construo: pagamentos, webhooks e usuários reais." },
  { icon: Layers, title: "Visão de ponta a ponta", text: "Do banco de dados à interface, e agora também à infraestrutura." },
  { icon: Search, title: "Aprendo resolvendo", text: "Leio documentação, testo, quebro e conserto até funcionar." },
  { icon: Code2, title: "Código organizado", text: "Tipagem, componentes reutilizáveis e commits que contam a história." },
];

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <SectionHeading index="01 / SOBRE" title="Mais do que código." subtitle="Soluções que as pessoas usam." />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <ScrollHighlight
            className="text-2xl leading-snug font-semibold text-text"
            text="Gosto de transformar curiosidade em sistemas que resolvem problemas reais."
          />
          <p>
            Sou estudante de <strong className="text-text">Análise e Desenvolvimento de Sistemas na Estácio</strong> e aprendo
            construindo. O CurrículosPRO, por exemplo, está no ar com pagamento via Pix integrado ao Mercado Pago.
          </p>
          <p>
            Também gosto de automatizar tarefas com código, como um extrator de dados de PDFs que criei. Hoje estudo
            <strong className="text-text"> Linux, redes, Docker, Zabbix e Grafana</strong> para entender o sistema inteiro, do
            servidor à tela.
          </p>
          <p>
            Também concluí o curso FluêncIA de Inteligência Artificial no Senai SP e o Power BI do básico ao avançado.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <SpotlightCard className="group h-full rounded-2xl border border-line bg-surface/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/30">
                <span className="inline-grid size-11 place-items-center rounded-xl border border-cyan/20 bg-cyan/5 transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:border-cyan/50 group-hover:shadow-[0_0_24px_-4px_rgb(85_216_244/0.5)]">
                  <p.icon className="size-5 text-cyan" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
