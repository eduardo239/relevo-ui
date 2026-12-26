// Busca no servidor
import { useRef, useState } from "react";
import { Combobox, Field, type ComboboxOption } from "relevo-ui";
import { Search } from "lucide-react";

const people = ["Bento Salles", "Clara Pires", "Davi Rocha", "Elis Moura", "Franco Reis", "Iara Lopes", "Marina Duarte", "Téo Nakamura"];

// Troque por uma chamada à sua API.
const fetchPeople = (text: string) =>
  new Promise<ComboboxOption[]>((done) => {
    setTimeout(() => done(people.filter((p) => p.toLowerCase().includes(text.toLowerCase())).map((p) => ({ value: p, label: p }))), 700);
  });

export default function Demo() {
  const [options, setOptions] = useState<ComboboxOption[]>([]);
  const [loading, setLoading] = useState(false);
  const last = useRef("");

  async function search(text: string) {
    last.current = text;
    setLoading(text !== "");
    if (!text) return setOptions([]);
    const result = await fetchPeople(text);
    if (last.current !== text) return; // chegou uma busca mais nova
    setOptions(result);
    setLoading(false);
  }

  return (
    <Field label="Responsável" style={{ width: "min(340px, 100%)" }}>
      <Combobox filter={false} options={options} loading={loading} onSearch={search} startIcon={<Search />} placeholder="Digite um nome" emptyText="Digite para buscar na equipe" />
    </Field>
  );
}
