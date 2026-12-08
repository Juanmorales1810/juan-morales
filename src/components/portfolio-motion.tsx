"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
let introPlayed = false;
export default function PortfolioMotion({
    children,
}: {
    children: React.ReactNode;
}) {
    const root = useRef<HTMLElement>(null);
    useEffect(() => {
        const media = gsap.matchMedia();
        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                if (!introPlayed) {
                    introPlayed = true;
                    gsap.timeline({
                        defaults: { ease: "power3.out", duration: 0.9 },
                    })
                        .from(".hero-enter", {
                            y: 30,
                            opacity: 0,
                            stagger: 0.12,
                        })
                        .from(
                            ".hero-portrait",
                            { y: 30, opacity: 0, duration: 1.2 },
                            0.15,
                        );
                }
                root.current?.querySelectorAll(".reveal").forEach((element) => {
                    if (
                        element.getBoundingClientRect().top < window.innerHeight
                    )
                        return;
                    gsap.from(element, {
                        y: 32,
                        opacity: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: element,
                            start: "top 92%",
                            once: true,
                        },
                    });
                });
            },
            root,
        );
        media.add(
            "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
            () => {
                gsap.to(".portrait-image", {
                    yPercent: 7,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".hero-portrait",
                        start: "top top",
                        end: "bottom top",
                        scrub: 1,
                    },
                });
            },
            root,
        );
        const refresh = () => ScrollTrigger.refresh();
        const images = Array.from(root.current?.querySelectorAll("img") ?? []);
        images.forEach((image) => image.addEventListener("load", refresh));
        let mounted = true;
        document.fonts.ready.then(() => {
            if (mounted) refresh();
        });
        return () => {
            mounted = false;
            images.forEach((image) =>
                image.removeEventListener("load", refresh),
            );
            media.revert();
        };
    }, []);
    return (
        <main id="contenido" ref={root} className="mx-auto w-full">
            {children}
        </main>
    );
}
