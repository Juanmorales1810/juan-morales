import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
export default function Footer() {
    return (
        <footer className="container mx-auto flex items-center justify-between gap-6 border-t px-4 py-8 max-[760px]:flex-wrap">
            <Link href="/#Inicio" className="font-[650] text-[32px] leading-none tracking-[-3px]" aria-label="Volver al inicio">jm<span className="text-primary">.</span></Link>
            <p className="text-[11px] text-muted-foreground max-[760px]:order-3 max-[760px]:basis-full">© {new Date().getFullYear()} Juan Morales · Hecho con intención.</p>
            <div className="flex gap-6">
                <a className="flex min-h-11 items-center gap-1.5 text-xs" href="https://github.com/Juanmorales1810" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
                <a className="flex min-h-11 items-center gap-1.5 text-xs" href="https://www.linkedin.com/in/juan-exequiel-morales/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            </div>
        </footer>
    );
}
