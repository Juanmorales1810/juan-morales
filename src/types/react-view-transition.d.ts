import "react/experimental";

// Next.js bundles the named API; the installed React types still use its previous name.
declare module "react" {
    export const ViewTransition: typeof unstable_ViewTransition;
}
