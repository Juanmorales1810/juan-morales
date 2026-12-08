"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./motion/theme-toggle";
const items = [
    { name: "Proyectos", href: "/#Proyectos" },
    { name: "Sobre mí", href: "/#sobre-mi" },
    { name: "Experiencia", href: "/#Experiencia" },
];
export function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    // Transparent at top, glass after 100px of scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 100);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const glass = scrolled || open;
    return (
        <header
            className={`fixed top-0 z-30 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${glass ? "border-border/50 bg-background/60 backdrop-blur-md backdrop-saturate-150" : "border-transparent bg-transparent"}`}
        >
            <div
                className={`container mx-auto flex w-full items-center gap-8 px-4 transition-[padding] duration-300 max-[760px]:justify-between ${glass ? "py-3" : "py-6"}`}
            >
                <a
                    className="absolute left-[5%] top-2.5 z-50 -translate-y-[150%] bg-background p-3 focus:translate-y-0"
                    href="#contenido"
                >
                    Saltar al contenido
                </a>
                <Link
                    href="/#Inicio"
                    className="text-[44px] font-[650] leading-none tracking-[-5px]"
                    onClick={() => setOpen(false)}
                    aria-label="Juan Morales, inicio"
                >
                    jm<span className="text-primary">.</span>
                </Link>
                <nav
                    id="main-navigation"
                    className={`ml-auto items-center gap-8 text-sm max-[1050px]:gap-5 max-[760px]:absolute max-[760px]:inset-x-[5%] max-[760px]:top-[72px] max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-2.5 max-[760px]:border max-[760px]:bg-popover max-[760px]:p-5 max-[760px]:shadow-[0_12px_24px_#0001] min-[761px]:flex ${open ? "flex" : "hidden"}`}
                    aria-label="Navegación principal"
                >
                    {items.map((item) => (
                        <Link
                            className="inline-flex min-h-11 items-center gap-4 transition-colors duration-200 hover:text-primary max-[760px]:px-3"
                            key={item.name}
                            href={item.href}
                            onClick={() => setOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        className="border-b border-foreground inline-flex min-h-11 items-center gap-4 transition-colors duration-200 hover:text-primary max-[760px]:px-3"
                        href="/#Contacto"
                        onClick={() => setOpen(false)}
                    >
                        Hablemos <ArrowUpRight size={16} />
                    </Link>
                </nav>
                <div className="flex items-center gap-2.5 max-[760px]:ml-auto">
                    <ThemeToggle
                        variant="circle-blur"
                        start="top-right"
                        className="p-2.5 size-11 bg-transparent shadow-none"
                        iconClassName="h-5 w-5"
                    />
                    <button
                        className="hidden max-[760px]:grid max-[760px]:place-items-center size-11 bg-transparent shadow-none"
                        aria-label={open ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={open}
                        aria-controls="main-navigation"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </header>
    );
}
