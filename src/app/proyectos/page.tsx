import Link from "next/link";
import PageTransition from "@/components/page-transition";
import PortfolioMotion from "@/components/portfolio-motion";
import Contact from "@/components/interfaces/contact";
import { ProjectGrid } from "@/components/interfaces/proyects";
import { projects } from "@/config/projects";

export default function Page() {
    return (
        <PageTransition>
            <PortfolioMotion>
                <main id="contenido" className="w-full">
                    <section className="container mx-auto px-4 pt-32 pb-20 max-[760px]:pt-24">
                        <Link
                            href="/#Proyectos"
                            className="hero-enter mb-12 inline-flex min-h-11 items-center gap-5 border-b text-[13px] transition-colors duration-200 hover:text-primary"
                        >
                            ← Volver al portfolio
                        </Link>
                        <div className="mb-14 flex items-end justify-between gap-8 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-5">
                            <div>
                                <p className="hero-enter font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                                    ARCHIVO / {projects.length} PROYECTOS
                                </p>
                                <h1 className="hero-enter mt-5 text-[clamp(44px,6vw,88px)] font-[450] leading-[1.05] tracking-[-.055em]">
                                    Todo lo que
                                    <br />
                                    estuve{" "}
                                    <em className="font-[Georgia,Times_New_Roman,serif] font-normal tracking-[-.055em] text-primary">
                                        construyendo.
                                    </em>
                                </h1>
                            </div>
                            <p className="hero-enter text-sm leading-[1.7] text-muted-foreground">
                                Sitios, plataformas y dashboards
                                <br />
                                para marcas de Chile y Argentina.
                            </p>
                        </div>
                        <ProjectGrid items={projects} detailed />
                    </section>
                    <div className="container mx-auto px-4">
                        <div className="border-t pt-10 reveal">
                            <p className="font-mono text-[11px] font-medium leading-[1.8] tracking-[.08em] text-muted-foreground">
                                SIGUIENTE PASO
                            </p>
                            <Contact />
                        </div>
                    </div>
                </main>
            </PortfolioMotion>
        </PageTransition>
    );
}
