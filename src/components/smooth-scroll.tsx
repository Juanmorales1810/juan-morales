"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
    const lenisRef = useRef<LenisRef>(null);
    // ponytail: reduced-motion checked once on mount; native scroll stays as fallback
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        setEnabled(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }, []);

    // GSAP ticker drives Lenis so ScrollTrigger and Lenis share one frame loop
    useEffect(() => {
        if (!enabled) return;
        const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        return () => gsap.ticker.remove(update);
    }, [enabled]);

    useLenis(ScrollTrigger.update);

    if (!enabled) return null;
    return (
        <ReactLenis
            root
            ref={lenisRef}
            options={{ autoRaf: false, anchors: { offset: -100 } }}
        />
    );
}
