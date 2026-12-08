"use client";

import { motion, MotionConfig } from "motion/react";
import { cn } from "cn";
import { ArrowUpRight, Code2, Monitor, Smartphone } from "lucide-react";

const heading = "Mi historia";
const description =
    "Nací el 18 de octubre de 1995 en San Juan, Argentina. La curiosidad por la tecnología me llevó del diseño gráfico al desarrollo de software, siempre con ganas de seguir aprendiendo.";

const chapters = [
    {
        title: "Mi inicio",
        content:
            "Desde muy chico me llamaron la atención las computadoras. En la adolescencia esa curiosidad se volvió interés por el software, y lo que empezó como un hobby terminó definiendo mi camino.",
        image: { src: "/SobreMi.webp", alt: "Juan Morales" },
    },
    {
        title: "Diseño gráfico",
        content:
            "Me formé primero en diseño gráfico: composición, color y usabilidad. Esa base visual despertó una pregunta: ¿cómo hago para que estos diseños cobren vida en la web?",
        image: {
            src: "/images/proyects/grafico1.webp",
            alt: "Piezas de diseño gráfico",
        },
    },
    {
        title: "Desarrollo de software",
        content:
            "Empecé con HTML y CSS, descubrí JavaScript y después React y Next.js. Hoy desarrollo aplicaciones web, de escritorio con Tauri v2 y Android nativo con Kotlin.",
        image: { src: "/images/proyects/next.webp", alt: "Desarrollo web" },
    },
];

// TODO: reemplazar por logos reales
const logos = [
    {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/logos/fictional-company-logo-1.svg",
        alt: "Acme",
    },
    {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/logos/fictional-company-logo-2.svg",
        alt: "Creative",
    },
    {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/logos/fictional-company-logo-3.svg",
        alt: "Octan",
    },
    {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/logos/fictional-company-logo-4.svg",
        alt: "Newco",
    },
    {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/logos/fictional-company-logo-5.svg",
        alt: "Contoso",
    },
    {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/logos/fictional-company-logo-6.svg",
        alt: "Fabrikam",
    },
];

const stats = [
    {
        value: "7+",
        label: "Años creando para la web",
        description:
            "Desde mis primeros sitios con WordPress en 2019 hasta aplicaciones a medida.",
    },
    {
        value: "+120",
        label: "Proyectos",
        description:
            "Sitios, aplicaciones web, de escritorio y Android entregados para clientes y equipos.",
    },
    {
        value: "4",
        label: "Equipos y organizaciones",
        description: "Devanthos, DISEI SRL, Gobierno de San Juan y Mind Bench.",
    },
];

const journeyTitle = "Lo que sigue";
const journey = [
    "Hoy trabajo en DISEI SRL, subcontratista de Naturgy, creando herramientas que optimizan procesos administrativos y operativos: gestión de stock, un chatbot con IA para despacho de materiales y apps que funcionan sin conexión.",
    "Sigo en la búsqueda constante de conocimiento y trato día a día de aprender nuevas tecnologías y herramientas para mejorar como desarrollador.",
];

const About = ({ className }: { className?: string }) => (
    <MotionConfig reducedMotion="user">
        <section id="sobre-mi" className={cn("py-32 bg-card", className)}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col gap-14 md:gap-10">
                    <div className="grid grid-cols-2 gap-[12%] max-[760px]:grid-cols-1 max-[760px]:gap-2.5  max-[760px]:py-[70px]">
                        <div className="reveal">
                            <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                                02 / UN POCO SOBRE MÍ
                            </p>
                            <h2 className="mt-5 text-[clamp(36px,4vw,60px)] font-[450] leading-[1.14] tracking-[-.055em]">
                                Curiosidad por
                                <br />
                                crear. Criterio
                                <br />
                                para{" "}
                                <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary">
                                    resolver.
                                </em>
                            </h2>
                            <a
                                className="inline-flex min-h-11 items-center gap-5 border-b text-[13px] transition-colors duration-200 hover:text-primary mt-[30px]"
                                href="https://www.linkedin.com/in/juan-exequiel-morales/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Conoceme en LinkedIn <ArrowUpRight size={18} />
                            </a>
                        </div>
                        <div className="pt-8 max-[760px]:pt-5 reveal">
                            <p className="mb-6 text-[27px] leading-[1.4] tracking-[-.035em] text-foreground">
                                El buen diseño se siente.
                                <br />
                                El buen código lo hace posible.
                            </p>
                            <p className="mb-6 text-[15px] leading-[1.8] text-muted-foreground">
                                Mi camino empezó con el diseño gráfico y
                                evolucionó hacia el desarrollo web. Esa
                                combinación define cómo trabajo: pienso en la
                                experiencia de las personas y cuido cada detalle
                                de la interfaz.
                            </p>
                            <p className="mb-6 text-[15px] leading-[1.8] text-muted-foreground">
                                Soy Juan Domingo Exequiel Morales, desarrollador
                                de software en San Juan, Argentina. Actualmente
                                trabajo en DISEI SRL, subcontratista de Naturgy,
                                creando soluciones web, de escritorio y Android
                                para optimizar procesos administrativos y
                                operativos. Además, llevo adelante Devanthos, mi
                                estudio de desarrollo e inteligencia artificial,
                                donde creo sitios, aplicaciones a medida y
                                asistentes con IA que atienden clientes por
                                WhatsApp, Telegram y web.
                            </p>
                            <div className="mt-9 border-t">
                                <div className="flex items-center gap-[18px] border-b py-4 text-sm">
                                    <Code2 className="text-primary" size={20} />
                                    <span>Desarrollo web</span>
                                </div>
                                <div className="flex items-center gap-[18px] border-b py-4 text-sm">
                                    <Monitor
                                        className="text-primary"
                                        size={20}
                                    />
                                    <span>Aplicaciones de escritorio</span>
                                </div>
                                <div className="flex items-center gap-[18px] border-b py-4 text-sm">
                                    <Smartphone
                                        className="text-primary"
                                        size={20}
                                    />
                                    <span>
                                        Android nativo y soluciones offline
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid gap-12 md:grid-cols-3 md:gap-x-10 md:gap-y-20">
                        <div className="mt-6 grid gap-12 md:col-span-3 md:mt-10 md:grid-cols-3 md:gap-10">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="flex flex-col gap-3"
                                >
                                    <p className="text-5xl font-medium tracking-tighter md:text-6xl">
                                        {stat.value}
                                    </p>
                                    <p className="text-base font-medium">
                                        {stat.label}
                                    </p>
                                    <p className="text-base leading-7 text-muted-foreground">
                                        {stat.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </MotionConfig>
);

export { About };
