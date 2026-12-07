"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Calculator, Users, Wrench, Code, Network, Zap, Cog, Briefcase, GraduationCap, type LucideIcon } from "lucide-react";

/* ─────────────────────────────────────────────
   Tipos
   ───────────────────────────────────────────── */
interface CursoAPI {
  id: string;
  nome: string;
  duracao: string;
  mensalidade: string;
  descricao: string;
  preco: number;
}

interface CursoUI extends CursoAPI {
  Icone: LucideIcon;
}

/* ─────────────────────────────────────────────
   Mapa: nome do curso → ícone Lucide
   ───────────────────────────────────────────── */
function iconeDoCurso(nome: string): LucideIcon {
  const n = nome.toLowerCase();

  if (n.includes("electricidade") || n.includes("elétric")) return Zap;
  if (n.includes("mecânica") || n.includes("mecanica")) return Cog;
  if (n.includes("suporte informático") || n.includes("suporte informatico")) return Cpu;
  if (n.includes("programação") || n.includes("programacao")) return Code;
  if (n.includes("administração de sistemas") || n.includes("administracao de sistemas")) return Network;
  if (n.includes("contabilidade")) return Calculator;
  if (n.includes("recursos humanos")) return Users;
  if (n.includes("gestão") || n.includes("gestao")) return Briefcase;
  if (n.includes("manutenção") || n.includes("manutencao")) return Wrench;

  return GraduationCap;
}

/* Máscara de transparência: o carrossel desvanece-se nas duas pontas
   sobre o fundo real, sem faixas de cor sólida. */
const mascaraFade =
  "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)";

/* ─────────────────────────────────────────────
   Banner
   ───────────────────────────────────────────── */
export function BannerPolitec() {
  const [cursos, setCursos] = useState<CursoUI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      try {
        const res = await fetch("https://backend-politec.unitec.ac.mz/cursos", { cache: "no-store" });
        const json = await res.json();

        const lista: CursoAPI[] = Array.isArray(json) ? json : json?.cursos ?? json?.data ?? [];

        const formatados = lista.map((c) => ({
          ...c,
          Icone: iconeDoCurso(c.nome),
        }));

        if (!cancelado) setCursos(formatados);
      } catch (err) {
        console.error("Erro ao carregar cursos:", err);
      } finally {
        if (!cancelado) setLoading(false);
      }
    }

    carregar();
    return () => {
      cancelado = true;
    };
  }, []);

  const temCursos = cursos.length > 0;

  return (
    <section className="w-full bg-background">
      <div className="relative isolate overflow-hidden bg-primary text-primary-foreground shadow-elevated">
        {/* Imagem desktop */}
        <div className="absolute inset-0 -z-10 hidden md:block">
          <Image
            src="/images/bannerpolitec.png"
            alt="Estudante do Instituto Médio Politécnico"
            fill
            sizes="(min-width: 768px) 100vw"
            className="object-cover object-[center_30%]"
            priority
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--primary)_0%,color-mix(in_oklab,var(--primary)_88%,transparent)_45%,transparent_80%)]" />
        </div>

        {/* Imagem mobile, desfocada e com película escura para o texto centrado ler bem */}
        <div className="absolute inset-0 -z-10 overflow-hidden md:hidden">
          <Image
            src="/images/bannerpolitecmob.jpeg"
            alt="Estudante do Instituto Médio Politécnico"
            fill
            sizes="(max-width: 767px) 100vw"
            className="scale-110 object-cover object-center blur-sm"
            priority
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>

        {/* Conteúdo */}
        <div className="relative flex min-h-[360px] flex-col items-center justify-center py-12 px-6 text-center sm:px-10 md:min-h-[400px] md:items-start md:px-16 md:text-left lg:pl-24 lg:pr-16 xl:pl-32 xl:pr-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/90">
            Instituto Médio Politécnico
          </p>

          <h2 className="mt-3 max-w-lg text-3xl font-extrabold leading-[1.1] md:text-4xl lg:text-5xl">
            Formação técnica.
            <br className="hidden sm:block" />
            Futuro garantido.
          </h2>

          <p className="mt-4 max-w-md text-sm text-primary-foreground/85 md:text-base">
            Cursos profissionais nas áreas de TICs, Gestão e Manutenção Industrial, com estágio incluído e formação orientada para o mercado de trabalho.
          </p>

          {/* Carrossel de cursos — largura limitada à zona à esquerda da imagem em desktop */}
          <div
            className="relative mt-6 w-full overflow-hidden md:w-[46vw]"
            style={{ maskImage: mascaraFade, WebkitMaskImage: mascaraFade }}
          >
            {loading && (
              <div className="flex h-10 items-center justify-center text-sm text-primary-foreground/70 md:justify-start">
                A carregar cursos...
              </div>
            )}

            {!loading && !temCursos && (
              <div className="flex h-10 items-center justify-center text-sm text-primary-foreground/70 md:justify-start">
                Nenhum curso disponível no momento.
              </div>
            )}

            {!loading && temCursos && (
              <motion.div
                className="flex w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: cursos.length * 4,
                  ease: "linear",
                  repeat: Infinity,
                }}
                style={{ willChange: "transform" }}
              >
                {/* Duas cópias idênticas para o loop ficar contínuo */}
                {[0, 1].map((copia) => (
                  <ul
                    key={copia}
                    aria-hidden={copia === 1}
                    className="flex shrink-0 items-center gap-4 p-4 pr-4"
                  >
                    {cursos.map(({ id, nome, Icone }) => (
                      <li key={`${id}-${copia}`} className="flex shrink-0 items-center gap-4">
                        <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary/90 text-secondary-foreground ring-1 ring-primary-foreground/30">
                            <Icone className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          {nome}
                        </span>
                        <span className="h-5 w-px bg-primary-foreground/10" aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                ))}
              </motion.div>
            )}
          </div>

          <Link
            href="https://politec.ac.mz"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-glow transition-colors hover:bg-secondary/90"
          >
            Ver todos os cursos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}