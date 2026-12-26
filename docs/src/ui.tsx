import { useState, type ReactNode } from "react";
import { highlight } from "sugar-high";
import { IconButton } from "relevo-ui";
import { Check, Copy } from "lucide-react";

/** Transforma `trechos` entre crases em <code>. */
export const rich = (s: string): ReactNode => s.split(/(`[^`]+`)/).map((p, i) => (p.startsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p));

export function Code({ code, label, plain }: { code: string; label?: string; plain?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(code).then(
      () => {
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      },
      () => {},
    );
  return (
    <figure className="code">
      {label && <figcaption>{label}</figcaption>}
      <pre tabIndex={0}>{plain ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />}</pre>
      <IconButton size="sm" aria-label={done ? "Copiado" : "Copiar código"} onClick={copy}>{done ? <Check /> : <Copy />}</IconButton>
    </figure>
  );
}

export function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section className="sec" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
