"use client";

import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
} from "motion/react";
import { useCallback, useRef, useState } from "react";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects as allProjects, type Project } from "@/config/projects";

interface ProjectGridProps {
    items: Project[];
    detailed?: boolean;
    className?: string;
}

const ProjectGrid = ({ items, detailed, className }: ProjectGridProps) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const spring = { stiffness: 300, damping: 30, mass: 0.8 };
    const springX = useSpring(mouseX, spring);
    const springY = useSpring(mouseY, spring);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            mouseX.set(e.clientX - rect.left - 50);
            mouseY.set(e.clientY - rect.top + 30);
        },
        [mouseX, mouseY],
    );

    const hovered = hoveredIndex !== null ? items[hoveredIndex] : null;

    return (
        <div
            ref={containerRef}
            className={cn(
                "relative grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2",
                !detailed && "lg:grid-cols-3",
                className,
            )}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredIndex(null)}
        >
            {items.map((project, index) => {
                const media = (
                    <div
                        className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted"
                        onMouseEnter={() => setHoveredIndex(index)}
                    >
                        <Image
                            src={project.image}
                            alt={`Captura del proyecto ${project.title}`}
                            fill
                            sizes={
                                detailed
                                    ? "(min-width: 640px) 50vw, 100vw"
                                    : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            }
                            className="object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] group-hover:brightness-110"
                        />
                    </div>
                );
                return (
                    <article
                        key={project.title}
                        className="group relative reveal"
                    >
                        {project.url ? (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Abrir ${project.title}`}
                                className="block"
                            >
                                {media}
                            </a>
                        ) : (
                            media
                        )}

                        <div className="mt-4 flex justify-between gap-4">
                            <h3 className="text-sm leading-tight font-medium md:text-base">
                                {project.title}
                            </h3>
                            <div className="flex flex-col items-end text-right">
                                <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground uppercase">
                                    {project.kind}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {project.category}
                                </p>
                            </div>
                        </div>

                        {detailed && (
                            <>
                                <p className="mt-3 max-w-xl text-[13px] leading-[1.8] text-muted-foreground">
                                    {project.description}
                                </p>
                                {(project.url || project.repo) && (
                                    <div className="mt-3 flex gap-6">
                                        {project.url && (
                                            <a
                                                href={project.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-11 items-center gap-2 border-b text-[13px] transition-colors duration-200 hover:text-primary"
                                            >
                                                Ver sitio <ArrowUpRight size={16} />
                                            </a>
                                        )}
                                        {project.repo && (
                                            <a
                                                href={project.repo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex min-h-11 items-center gap-2 border-b text-[13px] transition-colors duration-200 hover:text-primary"
                                            >
                                                Repositorio{" "}
                                                <ArrowUpRight size={16} />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </article>
                );
            })}

            <AnimatePresence>
                {hovered?.url && (
                    <motion.div
                        style={{ x: springX, y: springY }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 25,
                            mass: 0.5,
                        }}
                        className="pointer-events-none absolute top-0 left-0 z-50 select-none max-[760px]:hidden"
                    >
                        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/95 px-3 py-3 text-sm font-medium whitespace-nowrap text-white shadow-2xl shadow-black/30 backdrop-blur-md">
                            Ver sitio
                            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-white/10">
                                <ArrowUpRight size={14} />
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const Projects = ({ className }: { className?: string }) => (
    <section id="Proyectos" className={cn("py-20", className)}>
        <div className="container mx-auto px-4">
            <div className="mb-10 flex items-end justify-between gap-8 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-5 reveal">
                <div>
                    <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                        01 / TRABAJO SELECCIONADO
                    </p>
                    <h2 className="mt-5 text-[clamp(36px,4vw,60px)] font-[450] leading-[1.14] tracking-[-.055em]">
                        Del concepto
                        <br />a la{" "}
                        <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary">
                            experiencia.
                        </em>
                    </h2>
                </div>
                <Link
                    href="/proyectos"
                    prefetch={true}
                    className="inline-flex min-h-11 items-center gap-5 border-b text-[13px] transition-colors duration-200 hover:text-primary"
                >
                    Todos los proyectos <ArrowUpRight size={18} />
                </Link>
            </div>
            <ProjectGrid items={allProjects.slice(0, 6)} />
        </div>
    </section>
);

export { Projects, ProjectGrid };
