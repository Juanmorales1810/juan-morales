export type SiteConfig = typeof siteConfig;

export const siteConfig = {
    name: "Juan Morales - Software Developer",
    description:
        "Juan Domingo Exequiel Morales, desarrollador de software en San Juan, Argentina. Aplicaciones web, de escritorio y Android con Next.js, React, TypeScript, Tauri v2 y Kotlin. Experiencia en Python, FastAPI e integración de IA.",
    navItems: [
        {
            label: "Portfolio",
            href: "/portfolio",
        },
        {
            label: "Blog",
            href: "/blog",
        },
    ],

    links: {
        github: "https://github.com/Juanmorales1810",
        twitter: "https://twitter.com/getnextui",
        docs: "https://nextui.org",
        discord: "https://discord.gg/9b6yyZKmH4",
        sponsor: "https://patreon.com/jrgarciadev",
    },
};
