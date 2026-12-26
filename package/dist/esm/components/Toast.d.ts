import { type ReactNode } from "react";
import { type AlertTone } from "./Feedback.js";
export interface ToastOptions {
    title: string;
    description?: string;
    /** @default "success" */
    tone?: AlertTone;
    /**
     * Tempo na tela em milissegundos. `0` deixa até a pessoa fechar.
     * @default 5000
     */
    duration?: number;
    /** Uma ação, como desfazer. */
    action?: {
        label: string;
        onClick: () => void;
    };
}
interface ToastApi {
    /** Mostra uma notificação e devolve o id. */
    toast: (options: ToastOptions) => number;
    dismiss: (id: number) => void;
}
/** Dispara notificações. Precisa estar dentro de `RelevoProvider`. */
export declare function useToast(): ToastApi;
/** Incluído no `RelevoProvider`; você não precisa montar. */
export declare function ToastProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export {};
