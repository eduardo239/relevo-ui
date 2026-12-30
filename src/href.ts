/** A navegação ignora controles no início e tabulações e quebras de linha no protocolo. */
export function isScriptHref(href?: string) {
  return href != null && /^[\u0000-\u0020]*javascript:/i.test(String(href).replace(/[\t\r\n]/g, ""));
}

export function externalRel(rel = "") {
  const tokens = new Set(rel.toLowerCase().split(/\s+/).filter(Boolean));
  tokens.delete("opener");
  return [...tokens.add("noopener").add("noreferrer")].join(" ");
}
