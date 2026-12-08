export type Project = {
    title: string;
    kind: string;
    category: string;
    description: string;
    image: string;
    url?: string;
    repo?: string;
};

const img = (name: string) => `/images/proyectos/${name}.webp`;

// Orden = prioridad. La home muestra los primeros 6.
export const projects: Project[] = [
    {
        title: "Devanthos",
        kind: "Sitio corporativo",
        category: "Desarrollo e IA",
        description:
            "Sitio del estudio de desarrollo e inteligencia artificial: servicios, proyectos y una demo animada de un asistente conectado a CRM y calendario.",
        image: img("devanthos"),
        url: "https://www.devanthos.com/",
    },
    {
        title: "Devi One",
        kind: "SaaS · Landing + App",
        category: "Inteligencia artificial",
        description:
            "Plataforma para crear asistentes con IA que atienden clientes por WhatsApp, Telegram y web, con bandeja de entrada unificada y toma de control humana.",
        image: img("devi-one"),
        url: "https://one.devanthos.com/",
    },
    {
        title: "Matcon",
        kind: "Sitio corporativo",
        category: "Construcción",
        description:
            "Sitio para una constructora de La Serena con estética de plano técnico: grillas, cotas y tipografía monoespaciada.",
        image: img("matcon"),
        url: "https://matcom-eta.vercel.app/",
    },
    {
        title: "Capital Ahorro",
        kind: "Plataforma web",
        category: "Finanzas",
        description:
            "Plataforma de planes de ahorro sin intereses para vehículos y artículos del hogar, con categorías, planes y registro de usuarios.",
        image: img("capital-ahorro"),
        url: "https://capital-ahorro.vercel.app/",
    },
    {
        title: "Puerto Velero",
        kind: "Landing page",
        category: "Inmobiliaria",
        description:
            "Landing inmobiliaria para departamentos y sitios en el borde costero de Coquimbo, con video aéreo y navegación flotante.",
        image: img("puerto-velero"),
        url: "https://puerto-velero.vercel.app/",
    },
    {
        title: "Hotel Terra Diaguita",
        kind: "Landing page",
        category: "Hotelería",
        description:
            "Sitio para un hotel boutique y spa en una casona colonial de La Serena: casas, habitaciones, galería y reservas.",
        image: img("terra-diaguita"),
        url: "https://www.terradiaguitaspa.cl/",
    },
    {
        title: "Instituto de Tierras Blancas",
        kind: "Sitio institucional",
        category: "Educación",
        description:
            "Sitio para un instituto de educación gratuita para jóvenes y adultos en La Serena y Coquimbo, con matrículas, testimonios y contacto por WhatsApp.",
        image: img("instituto-tierras-blancas"),
        url: "https://colegio-chile.vercel.app/",
    },
    {
        title: "Rehabkine",
        kind: "Landing page",
        category: "Salud",
        description:
            "Sitio para un centro de kinesiología en La Serena y Coquimbo, enfocado en agendar evaluaciones y mostrar resultados.",
        image: img("rehabkine"),
        url: "https://rehabkine.vercel.app/",
    },
    {
        title: "Estudio 19",
        kind: "Landing page",
        category: "Música",
        description:
            "Landing para un estudio de grabación con tipografía display, layout editorial y reproductor de audio integrado.",
        image: img("estudio-19"),
        url: "https://studio-19.vercel.app/",
    },
    {
        title: "BookMeUp",
        kind: "SaaS · Landing",
        category: "Reservas",
        description:
            "Plataforma de gestión de reservas y citas para profesionales y empresas, con planes, recursos para desarrolladores y multilenguaje.",
        image: img("bookmeup"),
        url: "https://book-me-up-sigma.vercel.app/",
    },
    {
        title: "Altos de Monardez",
        kind: "Landing page",
        category: "Eventos",
        description:
            "Sitio para un centro de eventos camino al Valle de Elqui, con galería, testimonios y contacto directo por WhatsApp.",
        image: img("altos-de-monardez"),
        url: "https://altos-monardez.vercel.app/",
    },
    {
        title: "Patagonia Valley",
        kind: "Landing page",
        category: "Turismo",
        description:
            "Landing para un santuario natural en la Patagonia chilena: ubicación, características, experiencia y consultas.",
        image: img("patagonia-valley"),
        url: "https://patagonia-cl.vercel.app/",
    },
    {
        title: "Pichirika",
        kind: "Plataforma web · Next.js",
        category: "Adopción de mascotas",
        description:
            "Portal para la adopción y cuidado de animales: conecta mascotas que necesitan hogar con personas dispuestas a darles uno.",
        image: img("pichirika"),
        url: "https://www.pichirika.com/",
        repo: "https://github.com/Juanmorales1810/pichirika",
    },
    {
        title: "Dominga Domínguez",
        kind: "Landing page · Astro + React",
        category: "Gastronomía",
        description:
            "Landing para un restaurante de mar y tierra frente a la caleta de pescadores de Coquimbo.",
        image: img("dominga-dominguez"),
        url: "https://www.domingadominguez.cl/",
        repo: "https://github.com/Juanmorales1810/dominga-dominguez",
    },
    {
        title: "El Rinconcito",
        kind: "Landing page · Astro + React",
        category: "Turismo",
        description:
            "Landing para un quincho con piscina y tinaja privada en La Serena y Coquimbo.",
        image: img("el-rinconcito"),
        url: "https://el-rinconcito.vercel.app/",
        repo: "https://github.com/Juanmorales1810/el-rinconcito",
    },
    {
        title: "Destape La Serena",
        kind: "Landing page · Astro + React",
        category: "Servicios",
        description:
            "Landing para un servicio de gasfitería y destapes 24/7 en La Serena y Coquimbo, orientada a llamadas y WhatsApp.",
        image: img("destape-la-serena"),
        url: "https://destapes-la-serena-ten.vercel.app/",
        repo: "https://github.com/Juanmorales1810/destapes-la-serena",
    },
    {
        title: "Fishy Air",
        kind: "Landing page",
        category: "E-commerce",
        description:
            "Sitio para una marca de aromatizantes inspirados en la pesca deportiva y la naturaleza de Chile.",
        image: img("fishy-air"),
        url: "https://fishy-air.vercel.app/",
        repo: "https://github.com/Juanmorales1810/fishy-air",
    },
    {
        title: "Devi Chatbot",
        kind: "Aplicación web",
        category: "Inteligencia artificial",
        description:
            "Interfaz de chat con el asistente de IA de Devanthos: sugerencias de prompts, búsqueda web y fondo animado.",
        image: img("asistente-ia"),
        url: "https://devi-chatbot.vercel.app/",
    },
    {
        title: "EduPortal",
        kind: "Plataforma web",
        category: "Educación",
        description:
            "Plataforma de cursos online con catálogo, progreso del estudiante, certificados y comunidad.",
        image: img("eduportal"),
        url: "https://portal-educativo-two.vercel.app/",
    },
    {
        title: "Portal de Clientes",
        kind: "Dashboard",
        category: "Retail",
        description:
            "Portal de autogestión para clientes de una mueblería: pedidos, facturas, consultas, documentos y datos de cuenta.",
        image: img("muebles-del-hogar"),
        url: "https://customer-portal-ten-gray.vercel.app/dashboard",
    },
    {
        title: "Portal RR.HH.",
        kind: "Dashboard",
        category: "Recursos humanos",
        description:
            "Panel de recursos humanos para empleados: vacaciones, nóminas, documentos, directorio y comunicados.",
        image: img("portal-rrhh"),
    },
    {
        title: "Trenza Comunicaciones",
        kind: "Sitio corporativo · Next.js",
        category: "Comunicación",
        description:
            "Landing para una agencia de marketing digital en La Serena: producción audiovisual, redes, campañas ADS y SEO local.",
        image: img("trenza-comunicaciones"),
        url: "https://trenza-landing.vercel.app/",
        repo: "https://github.com/Juanmorales1810/trenza-comunicaciones",
    },
    {
        title: "Trenza Matrimonios",
        kind: "Landing page",
        category: "Fotografía",
        description:
            "Servicios de fotografía y video de bodas en La Serena y Santiago.",
        image: "/images/portfolio/681_1x_shots_so.webp",
        url: "https://trensa-studio.vercel.app/",
        repo: "https://github.com/Juanmorales1810/trensa-studio",
    },
    {
        title: "Proviser Chile",
        kind: "Landing page · Astro + React",
        category: "Servicios",
        description: "Landing para un emprendimiento de servicios en La Serena.",
        image: "/images/portfolio/181_1x_shots_so.webp",
        url: "https://www.proviser-chile.cl/",
        repo: "https://github.com/Juanmorales1810/proviser",
    },
    {
        title: "H-S",
        kind: "Aplicación web",
        category: "Higiene y seguridad",
        description:
            "Plataforma para supervisar, seguir e implementar medidas de higiene y seguridad laboral.",
        image: "/images/portfolio/890_1x_shots_so.webp",
        url: "https://h-s-proyect.vercel.app/admin/resumen/estadisticas",
        repo: "https://github.com/Juanmorales1810/H-S",
    },
    {
        title: "Sabor y Encanto",
        kind: "Sitio web · Next.js",
        category: "Gastronomía",
        description:
            "Sitio gastronómico con componentes estilizados y una experiencia de usuario moderna.",
        image: "/images/portfolio/689_1x_shots_so.webp",
        url: "https://www.restaurantsaboryencanto.cl/",
        repo: "https://github.com/Juanmorales1810/sabor-y-encanto",
    },
    {
        title: "Jireh English Academy",
        kind: "Landing page",
        category: "Educación",
        description:
            "Cursos de inglés personalizados en La Serena para minería, negocios y viajes.",
        image: "/images/portfolio/80_1x_shots_so.webp",
        url: "https://jireh-english.vercel.app/",
        repo: "https://github.com/Juanmorales1810/jireh-english",
    },
];
