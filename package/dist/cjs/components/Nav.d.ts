import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
export interface NavProps extends HTMLAttributes<HTMLElement> {
    /** Nome da navegação para leitores de tela, como “Principal”. */
    "aria-label": string;
    /** Endereço da página atual. O `NavLink` com o mesmo `href` fica marcado. */
    current?: string;
    /**
     * `vertical` para laterais; `horizontal` para o topo da página.
     * @default "vertical"
     */
    orientation?: "vertical" | "horizontal";
    /** Só na vertical: mostra apenas os ícones, com o nome em uma dica. */
    collapsed?: boolean;
    /** Troca todos os `<a>` pelo link do seu roteador. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactNode;
}
/** Navegação do site ou aplicativo, na lateral ou no topo, com seções e grupos. */
export declare const Nav: import("react").ForwardRefExoticComponent<NavProps & import("react").RefAttributes<HTMLElement>>;
export interface NavSectionProps extends HTMLAttributes<HTMLLIElement> {
    /** Título da seção. */
    title: string;
}
/** Seção com título, para navegações verticais longas. */
export declare function NavSection({ title, className, children, ...rest }: NavSectionProps): import("react").JSX.Element;
export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    icon?: ReactNode;
    /** Contagem ou selo à direita. */
    badge?: ReactNode;
    /** Marca como página atual. Sem valor, compara o `href` com o `current` do `Nav`. */
    active?: boolean;
}
/** Um destino da navegação. */
export declare function NavLink({ icon, badge, active, className, children, ...rest }: NavLinkProps): import("react").JSX.Element;
export interface NavGroupProps {
    /** Nome do grupo. */
    label: ReactNode;
    icon?: ReactNode;
    /** Começa aberto. Um grupo que contém a página atual abre sozinho. */
    defaultOpen?: boolean;
    children: ReactNode;
}
/** Grupo de destinos. Na vertical, abre no lugar; na horizontal ou recolhida, abre em um painel. */
export declare function NavGroup({ label, icon, defaultOpen, children }: NavGroupProps): import("react").JSX.Element;
