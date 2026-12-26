// Painel de faturas
import { useMemo, useState } from "react";
import { Badge, Button, Chip, Dialog, EmptyState, Field, Heading, Input, NumberInput, Pagination, RelevoProvider, Select, Stack, Surface, Table, Text, useToast } from "relevo-ui";
import { Plus, Search, SearchX } from "lucide-react";

type Status = "Paga" | "Pendente" | "Atrasada";
interface Invoice { id: number; client: string; due: string; total: number; status: Status }

const tone = { Paga: "success", Pendente: "warning", Atrasada: "danger" } as const;
const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const initial: Invoice[] = [
  { id: 2041, client: "Padaria Aurora", due: "05/01", total: 1280, status: "Paga" },
  { id: 2042, client: "Oficina Trilho", due: "08/01", total: 640, status: "Pendente" },
  { id: 2043, client: "Clínica Horizonte", due: "22/12", total: 3915.5, status: "Atrasada" },
  { id: 2044, client: "Ateliê Mandacaru", due: "12/01", total: 870, status: "Pendente" },
  { id: 2045, client: "Mercado Beira-Rio", due: "15/01", total: 2204.9, status: "Paga" },
  { id: 2046, client: "Escola Girassol", due: "18/12", total: 1490, status: "Atrasada" },
  { id: 2047, client: "Café do Porto", due: "20/01", total: 312.4, status: "Pendente" },
];
const PER_PAGE = 5;

function Invoices() {
  const { toast } = useToast();
  const [list, setList] = useState(initial);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [client, setClient] = useState("");
  const [total, setTotal] = useState(500);
  const [term, setTerm] = useState("15/01");

  const found = useMemo(() => list.filter((i) => (!status || i.status === status) && i.client.toLowerCase().includes(query.toLowerCase())), [list, query, status]);
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const current = Math.min(page, pages);
  const sum = (s: Status) => list.filter((i) => i.status === s).reduce((a, i) => a + i.total, 0);

  function create() {
    const id = Math.max(...list.map((i) => i.id)) + 1;
    setList([{ id, client, due: term, total, status: "Pendente" }, ...list]);
    setOpen(false);
    setClient("");
    toast({ title: `Fatura ${id} criada`, description: `${client}, ${money(total)}` });
  }

  return (
    <Stack gap={5}>
      <Stack direction="row" justify="space-between" wrap>
        <Heading level={3} size="xl">Faturas</Heading>
        <Button variant="primary" startIcon={<Plus />} onClick={() => setOpen(true)}>Nova fatura</Button>
      </Stack>

      <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))" }}>
        {(["Paga", "Pendente", "Atrasada"] as const).map((s) => (
          <Surface key={s} padding={5}>
            <Badge tone={tone[s]} dot>{s === "Paga" ? "Recebido" : s === "Pendente" ? "A receber" : "Atrasado"}</Badge>
            <Heading level={4} size="lg" style={{ marginTop: 12 }}>{money(sum(s))}</Heading>
          </Surface>
        ))}
      </div>

      <Stack direction="row" gap={3} wrap>
        <Input type="search" aria-label="Buscar cliente" placeholder="Buscar cliente" endIcon={<Search />} value={query} onChange={(e) => setQuery(e.target.value)} style={{ flex: "1 1 220px" }} />
        {(["Paga", "Pendente", "Atrasada"] as const).map((s) => (
          <Chip key={s} selected={status === s} onClick={() => setStatus(status === s ? null : s)}>{s}</Chip>
        ))}
      </Stack>

      {found.length ? (
        <Table aria-label="Faturas">
          <thead><tr><th>Número</th><th>Cliente</th><th>Vencimento</th><th>Total</th><th>Situação</th></tr></thead>
          <tbody>
            {found.slice((current - 1) * PER_PAGE, current * PER_PAGE).map((i) => (
              <tr key={i.id}>
                <th scope="row">{i.id}</th><td>{i.client}</td><td>{i.due}</td><td>{money(i.total)}</td>
                <td><Badge tone={tone[i.status]} dot>{i.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <EmptyState icon={<SearchX />} title="Nada encontrado" description="Tente outro nome ou limpe os filtros." action={<Button onClick={() => { setQuery(""); setStatus(null); }}>Limpar filtros</Button>} />
      )}

      <Stack direction="row" justify="space-between" wrap>
        <Text size="sm" tone="soft">{found.length} {found.length === 1 ? "fatura" : "faturas"}</Text>
        <Pagination count={pages} page={current} onPageChange={setPage} />
      </Stack>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Nova fatura"
        footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button><Button variant="primary" disabled={!client.trim()} onClick={create}>Criar fatura</Button></>}
      >
        <Stack gap={5}>
          <Field label="Cliente" required><Input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Nome da empresa" /></Field>
          <Stack direction="row" gap={5} align="flex-start" wrap>
            <Field label="Valor em reais"><NumberInput min={0} step={50} value={total} onValueChange={setTotal} /></Field>
            <Field label="Vencimento" style={{ flex: "1 1 180px" }}>
              <Select value={term} onValueChange={setTerm} options={["15/01", "30/01", "15/02"].map((d) => ({ value: d, label: `Dia ${d}` }))} />
            </Field>
          </Stack>
        </Stack>
      </Dialog>
    </Stack>
  );
}

export default function InvoicesApp() {
  return (
    <RelevoProvider theme="porcelana" page={false} style={{ background: "var(--rv-backdrop)", padding: "28px 20px" }}>
      <Invoices />
    </RelevoProvider>
  );
}
