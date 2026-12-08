"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PatternWaves from "../PatternWaves";

export default function Hero() {
    const { resolvedTheme } = useTheme();
    return (
        <section className="relative min-h-dvh py-20">
            <div
                className="absolute w-full h-full inset-0 -z-10 overflow-hidden"
                aria-hidden="true"
            >
                <PatternWaves
                    preset="terminal"
                    color="#dc3e10"
                    // ponytail: mismos valores que --background en globals.css (WebGL necesita color literal)
                    backgroundColor={
                        resolvedTheme === "light" ? "#f4f1eb" : "#191917"
                    }
                    fade="edges"
                    interactive
                    cursorSize={10}
                    cursorStrength={0.15}
                    pattern="glyph"
                    wave="ripple"
                    spacing={14}
                    markSize={0.95}
                    depth={0.75}
                    light={12}
                    shine={0.9}
                    contrast={1.4}
                    speed={0.25}
                    scale={1.1}
                    direction={200}
                    opacity={1}
                    fadeSize={0.5}
                    characters=".:-=+*#%@"
                    intro
                    paused={false}
                />
            </div>

            <section
                id="Inicio"
                className="relative isolate grid grid-cols-[1.16fr_1fr] items-stretch gap-[6%] px-4 pb-[50px] pt-[22px] max-[1050px]:gap-[4%] max-[760px]:grid-cols-1 max-[760px]:gap-8 max-[760px]:pt-3 container mx-auto"
            >
                <div className="flex flex-col pt-8 max-[760px]:pt-4">
                    <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground hero-enter flex items-center gap-[9px] max-[760px]:text-[9px]">
                        <span className="size-1.5 shrink-0 rounded-full bg-primary" />{" "}
                        SAN JUAN, ARGENTINA · SOFTWARE DEVELOPER
                    </p>
                    <h1 className="hero-enter mb-8 mt-[34px] text-[clamp(50px,5.5vw,80px)] font-medium leading-[1.07] tracking-[-.067em] min-[1600px]:text-[86px] max-[1050px]:text-[59px] max-[760px]:my-[25px] max-[760px]:text-[clamp(48px,9.8vw,72px)]">
                        Ideas claras.
                        <br />
                        Interfaces
                        <br />
                        <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary drop-shadow-[0_0px_7px_rgba(234,161,126,0.55)]">
                            que conectan.
                        </em>
                    </h1>
                    <div className="flex max-w-[440px] gap-[22px] max-[760px]:max-w-[480px] max-[760px]:gap-[15px] hero-enter">
                        <span
                            className="text-[32px] leading-[1.1] text-primary"
                            aria-hidden="true"
                        >
                            ↳
                        </span>
                        <p className="text-[15px] leading-[1.8] text-muted-foreground max-[760px]:text-sm">
                            Soy{" "}
                            <strong className="font-medium text-foreground">
                                Juan Morales.
                            </strong>{" "}
                            Desarrollo aplicaciones web, de escritorio y Android
                            que simplifican procesos reales. Trabajo con
                            Next.js, React, TypeScript, Tauri v2 y Kotlin,
                            integrando IA y soluciones offline.
                        </p>
                    </div>
                    <div className="mt-8 flex items-center gap-7 max-[1050px]:gap-4 hero-enter">
                        <a
                            className="inline-flex items-center justify-between gap-6 rounded-[2px] bg-foreground px-6 py-[18px] text-[13px] text-background transition-colors duration-200 hover:bg-primary hover:text-primary-foreground max-[1050px]:gap-3 max-[1050px]:px-[18px] max-[1050px]:py-4"
                            href="#Proyectos"
                        >
                            Explorar proyectos <ArrowUpRight size={19} />
                        </a>
                        <a
                            className="inline-flex min-h-11 items-center gap-5 border-b text-[13px] transition-colors duration-200 hover:text-primary"
                            href="#Contacto"
                        >
                            Hablemos <ArrowUpRight size={18} />
                        </a>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-12 font-mono text-[10px] tracking-[.1em] text-muted-foreground max-[760px]:pt-[30px] hero-enter">
                        <span>DESARROLLO CON INTENCIÓN.</span>
                        <a
                            className="grid size-11 place-items-center rounded-full border"
                            href="#Proyectos"
                            aria-label="Bajar a los proyectos"
                        >
                            <ArrowDown size={18} />
                        </a>
                    </div>
                </div>
                <figure className="hero-portrait relative min-h-[620px] overflow-hidden rounded-[3px] bg-[#16120f] text-[#fff9f1] max-[1050px]:min-h-[560px] max-[760px]:aspect-[.9] max-[760px]:min-h-0 max-[760px]:self-start">
                    <Image
                        src="/juan-morales.webp"
                        alt="Juan Morales con un micrófono, durante una presentación"
                        fill
                        priority
                        sizes="(max-width: 760px) 100vw, 45vw"
                        className="portrait-image object-cover object-[53%_43%] max-[760px]:object-[center_35%]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,#0005,transparent_25%,transparent_60%,#000b)]" />
                    <div className="absolute inset-x-7 top-7 flex items-center justify-between font-mono text-[10px] tracking-[.14em]">
                        <span>DISEÑO + CÓDIGO</span>
                        <ArrowUpRight size={24} />
                    </div>
                    <figcaption className="absolute inset-x-7 bottom-[30px] flex items-end justify-between gap-3 text-[13px] leading-[1.6]">
                        <span>
                            Detrás de cada interfaz,
                            <br />
                            una persona.
                        </span>
                        <span className="font-[Georgia,serif] text-[23px] italic">
                            Juan Morales
                        </span>
                    </figcaption>
                </figure>
            </section>
        </section>
    );
}
