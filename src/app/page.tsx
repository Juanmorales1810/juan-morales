import PageTransition from "@/components/page-transition";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, Monitor, Smartphone } from "lucide-react";
import Hero from "@/components/interfaces/hero";
import Contact from "@/components/interfaces/contact";
import PortfolioMotion from "@/components/portfolio-motion";
import ScrollVelocity from "@/components/ScrollVelocity";
import { Projects } from "@/components/interfaces/proyects";
import { About } from "@/components/interfaces/sobre-mi";
const projects = [
  {
    name: "Pichirika",
    type: "PLATAFORMA WEB · NEXT.JS",
    image: "110",
    description: "Tecnología para conectar mascotas con su próximo hogar.",
    url: "https://www.pichirika.com/",
  },
  {
    name: "Trenza Comunicaciones",
    type: "SITIO CORPORATIVO · NEXT.JS",
    image: "838",
    description: "Una presencia digital para una marca que conecta historias.",
    url: "https://trenza-comunicaciones.vercel.app/",
  },
  {
    name: "Dominga Dominguez",
    type: "GASTRONOMÍA · ASTRO + REACT",
    image: "983",
    description: "Una experiencia web con la personalidad de su cocina.",
    url: "https://dominga-dominguez.vercel.app/",
  },
];
const experience = [
  {
    date: "2025 — ACTUALIDAD",
    role: "Fundador y Desarrollador",
    company: "Devanthos · Estudio de desarrollo e IA",
    description:
      "Estudio propio de desarrollo de software e inteligencia artificial. Sitios y aplicaciones a medida, y asistentes con IA que atienden clientes por WhatsApp, Telegram y web, conectados a CRM y calendario. Creador de Devi One, plataforma SaaS para crear esos asistentes con bandeja de entrada unificada y toma de control humana.",
  },
  {
    date: "DIC 2025 — ACTUALIDAD",
    role: "Desarrollador de Software",
    company: "DISEI SRL · Subcontratista de Naturgy",
    description:
      "Aplicaciones web con Next.js y de escritorio con Tauri v2 para procesos administrativos y operativos. Desarrollo de Traza junto con el jefe de IT para gestión de stock, un chatbot con IA para despacho de materiales y una app Android nativa con Kotlin y funcionamiento offline. Capacitación a usuarios y soporte IT de campo y a servidores en ubicaciones remotas.",
  },
  {
    date: "JUL 2024 — DIC 2025",
    role: "Desarrollador Front-End",
    company: "Gobierno de San Juan",
    description:
      "Interfaces con React y Tailwind CSS para organismos provinciales. Colaboración en APIs con Python y FastAPI para Desarrollo Humano y en la web app del Boletín Oficial. QA funcional, seguimiento de errores, gestión de requerimientos y capacitaciones internas sobre Git y GitHub.",
  },
  {
    date: "OCT 2022 — SEP 2025",
    role: "Desarrollador Front-End",
    company: "Mind Bench",
    description:
      "Aplicaciones con React y Astro y landing pages para campañas de marketing. Optimización del rendimiento, mantenimiento, colaboración con diseñadores, capacitaciones y auditorías de código.",
  },
  {
    date: "SEP 2022 — JUL 2024",
    role: "Diseñador Gráfico",
    company: "Mind Bench",
    description:
      "Materiales gráficos institucionales y recursos visuales para empresas y eventos. Revisión y priorización del backlog en equipo.",
  },
  {
    date: "MAR 2019 — OCT 2022",
    role: "Desarrollador WordPress",
    company: "Autónomo",
    description:
      "Sitios web para empresas locales con WordPress, Elementor y WooCommerce. Personalización con HTML, CSS y JavaScript, optimización SEO básica y soporte técnico.",
  },
];
const skillGroups = [
  {
    name: "Desarrollo web",
    items:
      "Next.js · React · TypeScript · JavaScript · HTML · CSS · Tailwind CSS · Astro",
  },
  {
    name: "Escritorio y Android",
    items: "Tauri v2 · Kotlin · Android nativo · Aplicaciones offline-first",
  },
  {
    name: "Backend y datos",
    items: "Python · FastAPI · APIs REST · MongoDB (pymongo) · Firebase",
  },
  {
    name: "IA y operaciones",
    items:
      "Chatbots con IA · Lenguaje natural · Gestión de inventario · Optimización de flujos de trabajo",
  },
  {
    name: "Calidad y herramientas",
    items:
      "Git · GitHub · WordPress · QA funcional · Seguimiento de errores · Gestión de requerimientos",
  },
  {
    name: "Soporte IT",
    items:
      "Soporte de campo · Soporte a servidores · Capacitación a usuarios en terreno",
  },
];
export default function Home() {
  return (
    <PageTransition>
      <PortfolioMotion>
        <Hero />
        <div className="flex items-center overflow-hidden justify-between gap-7 border-y py-7 max-[1050px]:flex-col max-[1050px]:items-start max-[1050px]:gap-4">
          <ScrollVelocity
            texts={[
              "Next.js ✦ React ✦ TypeScript ✦ Tauri v2 ✦ Kotlin ✦ FastAPI ✦",
              "Python ✦ JavaScript ✦ HTML ✦ CSS ✦ Tailwind CSS ✦ Astro ✦",
            ]}
            velocity={100}
            className=""
            numCopies={4}
            damping={50}
            stiffness={400}
          />
        </div>

        <Projects />

        <About />
        <section
          id="Experiencia"
          className="container mx-auto px-4 py-[110px] max-[760px]:py-[70px]"
        >
          <div className="mb-12 flex items-end justify-between gap-8 max-[760px]:mb-[30px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-5 reveal">
            <div>
              <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                03 / EL RECORRIDO
              </p>
              <h2 className="mt-5 text-[clamp(36px,4vw,60px)] font-[450] leading-[1.14] tracking-[-.055em]">
                Siempre{" "}
                <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary">
                  construyendo.
                </em>
              </h2>
            </div>
            <p className="text-sm leading-[1.7] text-muted-foreground">
              Del diseño al desarrollo.
              <br />
              Un aprendizaje que sigue.
            </p>
          </div>
          <div>
            {experience.map((exp) => (
              <article
                className="grid grid-cols-[.85fr_1.2fr_1.4fr] gap-[35px] border-t py-8 last:border-b max-[1050px]:grid-cols-[.8fr_1fr_1.2fr] max-[1050px]:gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-3 reveal"
                key={exp.date}
              >
                <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                  {exp.date}
                </p>
                <div>
                  <h3 className="mb-2 text-[22px] leading-[1.25] tracking-[-.04em] max-[760px]:text-2xl">
                    {exp.role}
                  </h3>
                  <span className="text-[13px] leading-[1.8] text-muted-foreground">
                    {exp.company}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.8] text-muted-foreground">
                  {exp.description}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section
          id="habilidades"
          className="container mx-auto px-4 py-[110px] max-[760px]:py-[70px]"
        >
          <div className="mb-12 flex items-end justify-between gap-8 max-[760px]:mb-[30px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-5 reveal">
            <div>
              <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                04 / HABILIDADES
              </p>
              <h2 className="mt-5 text-[clamp(36px,4vw,60px)] font-[450] leading-[1.14] tracking-[-.055em]">
                Herramientas para{" "}
                <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary">
                  resolver.
                </em>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-8 max-[760px]:grid-cols-1">
            {skillGroups.map((group) => (
              <article className="border-t pt-6 reveal" key={group.name}>
                <h3 className="mb-3 text-[21px] tracking-[-.035em]">
                  {group.name}
                </h3>
                <p className="mb-3 text-sm leading-[1.8] text-muted-foreground">
                  {group.items}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section
          id="formacion"
          className="py-[110px] max-[760px]:py-[70px] bg-card"
        >
          <div className="container mx-auto px-4">
            <div className="mb-12 flex items-end justify-between gap-8 max-[760px]:mb-[30px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-5 reveal">
              <div>
                <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                  05 / FORMACIÓN
                </p>
                <h2 className="mt-5 text-[clamp(36px,4vw,60px)] font-[450] leading-[1.14] tracking-[-.055em]">
                  Aprender para{" "}
                  <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary">
                    crear.
                  </em>
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8 max-[760px]:grid-cols-1">
              <article className="border-t pt-6 reveal">
                <p className="font-mono font-medium tracking-[.08em] mb-3 text-sm leading-[1.8] text-muted-foreground">
                  MAR 2009 — NOV 2015
                </p>
                <h3 className="mb-3 text-[21px] tracking-[-.035em]">
                  Diseño gráfico
                </h3>
                <p className="mb-3 text-sm leading-[1.8] text-muted-foreground">
                  Colegio Doctor Manuel Alvar Lopez · Bachelor of Arts (BA)
                </p>
              </article>
              <article className="border-t pt-6 reveal">
                <h3 className="mb-3 text-[21px] tracking-[-.035em]">
                  Formación complementaria
                </h3>
                <p className="mb-3 text-sm leading-[1.8] text-muted-foreground">
                  Código Facilito: Curso Profesional de TypeScript y Curso
                  Profesional de Backend.
                </p>
                <p className="mb-3 text-sm leading-[1.8] text-muted-foreground">
                  ONE · Alura Latam + Oracle: Formación React G4 y Formación
                  Front End G4.
                </p>
              </article>
              <article className="border-t pt-6 reveal">
                <h3 className="mb-3 text-[21px] tracking-[-.035em]">Idiomas</h3>
                <p className="mb-3 text-sm leading-[1.8] text-muted-foreground">
                  Inglés · Nivel básico.
                </p>
              </article>
            </div>
          </div>
        </section>
        <div className="container mx-auto px-4">
          <div className="border-t pt-10 reveal">
            <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
              06 / SIGUIENTE PASO
            </p>
            <Contact />
          </div>
        </div>
      </PortfolioMotion>
    </PageTransition>
  );
}
