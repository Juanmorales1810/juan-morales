import { ViewTransition } from "react";

export default function PageTransition({ children }: { children: React.ReactNode }) {
    return <ViewTransition name="portfolio-content" default="none" share="route-crossfade" enter="route-crossfade" exit="none">
        {children}
    </ViewTransition>;
}
