import { useState, type ReactElement } from "react";
import { cleanup, fireEvent, render as rtl, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import * as R from "relevo-ui";
import { Button, Calendar, Checkbox, Chip, DatePicker, DateRangePicker, RangeCalendar, Dialog, Field, Input, Knob, labelsEn, Menu, MenuItem, NumberInput, Pagination, Radio, RadioGroup, RelevoProvider, Select, Slider, Switch, Tab, TabList, TabPanel, Tabs, useToast } from "relevo-ui";

const render = (ui: ReactElement) => ({ user: userEvent.setup(), ...rtl(<RelevoProvider>{ui}</RelevoProvider>) });

describe("botões", () => {
  it("não envia formulário por padrão e bloqueia cliques ao carregar", async () => {
    const submit = vi.fn((e) => e.preventDefault());
    const click = vi.fn();
    const { user } = render(<form onSubmit={submit}><Button>Abrir</Button><Button type="submit" loading onClick={click}>Salvar</Button></form>);
    await user.click(screen.getByRole("button", { name: "Abrir" }));
    await user.click(screen.getByRole("button", { name: /Salvar/ }));
    expect(submit).not.toHaveBeenCalled();
    expect(click).not.toHaveBeenCalled();
  });
});

describe("formulários", () => {
  it("Field liga rótulo, ajuda e erro", () => {
    render(<Field label="E-mail" hint="Use o do trabalho" error="Inválido" required><Input /></Field>);
    const i = screen.getByLabelText(/E-mail/);
    expect(i).toHaveProperty("required", true);
    expect(i.getAttribute("aria-invalid")).toBe("true");
    const text = i.getAttribute("aria-describedby")!.split(" ").map((id) => document.getElementById(id)!.textContent).join(" ");
    expect(text).toContain("Inválido");
    expect(text).toContain("Use o do trabalho");
  });

  it("senha pode ser mostrada", async () => {
    const { user } = render(<Input type="password" aria-label="Senha" />);
    await user.click(screen.getByRole("button", { name: "Mostrar senha" }));
    expect(screen.getByLabelText("Senha").getAttribute("type")).toBe("text");
  });

  it("todos os valores chegam no FormData", async () => {
    let data: Record<string, FormDataEntryValue> = {};
    const { user, container } = render(
      <form onSubmit={(e) => { e.preventDefault(); data = Object.fromEntries(new FormData(e.currentTarget)); }}>
        <Input name="nome" aria-label="Nome" defaultValue="Ana" />
        <NumberInput name="qtd" aria-label="Quantidade" defaultValue={3} />
        <Select name="plano" aria-label="Plano" defaultValue="b" options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} />
        <Slider name="brilho" aria-label="Brilho" defaultValue={40} />
        <Knob name="volume" aria-label="Volume" defaultValue={7} />
        <Checkbox name="termos" label="Termos" defaultChecked />
        <Switch name="avisos" label="Avisos" />
        <RadioGroup name="entrega" label="Entrega" defaultValue="loja"><Radio value="loja" label="Loja" /><Radio value="casa" label="Casa" /></RadioGroup>
        <DatePicker name="dia" aria-label="Dia" defaultValue={new Date(2027, 0, 5)} />
        <Button type="submit">Enviar</Button>
      </form>,
    );
    await user.click(screen.getByLabelText("Casa"));
    await user.click(screen.getByRole("button", { name: "Enviar" }));
    expect(data).toEqual({ nome: "Ana", qtd: "3", plano: "b", brilho: "40", volume: "7", termos: "on", entrega: "casa", dia: "2027-01-05" });
    expect(container.querySelector("form")).toBeTruthy();
  });

  it("campos desabilitados não enviam valores, inclusive quando herdam o disabled de Field", () => {
    const options = [{ value: "a", label: "A" }];
    const date = new Date(2027, 0, 5);
    const { container } = render(
      <form>
        <Field label="Plano" disabled><Select name="plano" defaultValue="a" options={options} /></Field>
        <R.Combobox disabled name="cidade" defaultValue="a" options={options} />
        <R.MultiCombobox disabled name="tags" defaultValue={["a"]} options={options} />
        <DatePicker disabled name="dia" defaultValue={date} />
        <DateRangePicker disabled startName="inicio" endName="fim" defaultValue={{ start: date, end: date }} />
        <Field label="Volume" disabled><Knob name="volume" aria-label="Volume" defaultValue={7} /></Field>
        <Input readOnly name="nome" defaultValue="Ana" />
      </form>,
    );
    expect([...new FormData(container.querySelector("form")!)]).toEqual([["nome", "Ana"]]);
  });

  it("desabilitar um campo fecha sua lista mesmo ao reabilitá-lo", async () => {
    const user = userEvent.setup();
    const field = (disabled: boolean) => (
      <Field label="Plano" disabled={disabled}>
        <Select options={[{ value: "a", label: "A" }]} />
      </Field>
    );
    const { rerender } = rtl(field(false));
    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("listbox")).toBeTruthy();
    rerender(field(true));
    expect(screen.queryByRole("listbox")).toBeNull();
    rerender(field(false));
    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe("false");
  });

  it("readOnly impede mudanças por botões, setas e exclusão de uma casa selecionada", async () => {
    const change = vi.fn();
    const { user } = render(<>
      <NumberInput aria-label="Quantidade" readOnly defaultValue={2} onValueChange={change} />
      <R.OTPInput aria-label="Código" readOnly defaultValue="1234" onValueChange={change} />
    </>);
    await user.click(screen.getByRole("button", { name: "Aumentar" }));
    await user.click(screen.getByRole("spinbutton"));
    await user.keyboard("{ArrowUp}");
    await user.click(screen.getByLabelText("Código"));
    await user.keyboard("{Home}{Delete}{Backspace}");
    expect(change).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Código")).toHaveProperty("value", "1234");
  });

  it("NumberInput respeita limites, passo e vírgula", async () => {
    const change = vi.fn();
    const { user } = render(<NumberInput aria-label="Temp" min={16} max={30} step={0.5} defaultValue={29.5} onValueChange={change} />);
    const plus = screen.getByRole("button", { name: "Aumentar" });
    await user.click(plus);
    expect(change).toHaveBeenLastCalledWith(30);
    expect(plus).toHaveProperty("disabled", true);
    const i = screen.getByRole("spinbutton");
    await user.clear(i);
    await user.type(i, "18,5{Enter}");
    expect(change).toHaveBeenLastCalledWith(18.5);
    await user.clear(i);
    await user.type(i, "abc{Enter}");
    expect(i).toHaveProperty("value", "18.5");
  });

  it("Select funciona pelo teclado e pula desabilitados", async () => {
    const change = vi.fn();
    const { user } = render(<Field label="Fruta"><Select onValueChange={change} options={[{ value: "a", label: "Abacate" }, { value: "b", label: "Banana", disabled: true }, { value: "c", label: "Caju" }]} /></Field>);
    const c = screen.getByRole("combobox", { name: /Fruta/ });
    c.focus();
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(change).toHaveBeenLastCalledWith("c");
    expect(c.getAttribute("aria-expanded")).toBe("false");
    await user.keyboard("a");
    expect(change).toHaveBeenLastCalledWith("a");
    await user.keyboard("{Enter}{Escape}");
    expect(c.getAttribute("aria-expanded")).toBe("false");
  });

  it("Select busca sem acentos pelo teclado e ignora opções desabilitadas", async () => {
    const change = vi.fn();
    const { user } = render(<Select aria-label="Cidade" onValueChange={change} options={[
      { value: "ssa", label: "Salvador" },
      { value: "sl", label: "São Luís", disabled: true },
      { value: "sp", label: "São Paulo" },
    ]} />);
    screen.getByRole("combobox").focus();
    await user.keyboard("sao");
    expect(change).toHaveBeenLastCalledWith("sp");
  });

  it("Knob e Checkbox parcial", () => {
    const change = vi.fn();
    render(<><Knob aria-label="Vol" min={0} max={10} step={1} defaultValue={5} onValueChange={change} /><Checkbox label="Todos" indeterminate /></>);
    const k = screen.getByRole("slider");
    for (const [key, v] of [["ArrowUp", 6], ["End", 10], ["PageDown", 9], ["Home", 0]] as const) {
      fireEvent.keyDown(k, { key });
      expect(change).toHaveBeenLastCalledWith(v);
    }
    expect(screen.getByRole("checkbox")).toHaveProperty("indeterminate", true);
  });
});

describe("datas", () => {
  it("anda com setas e troca de mês", async () => {
    const change = vi.fn();
    const { user } = render(<Calendar defaultValue={new Date(2027, 0, 31)} onValueChange={change} />);
    screen.getByRole("button", { name: /31 de janeiro/ }).focus();
    await user.keyboard("{PageDown}");
    expect(document.activeElement?.getAttribute("aria-label")).toMatch(/28 de fevereiro de 2027/);
    await user.keyboard("{ArrowRight}{Enter}");
    expect(change.mock.lastCall![0].toDateString()).toBe(new Date(2027, 2, 1).toDateString());
  });

  it("DatePicker fecha ao escolher e respeita o mínimo", async () => {
    const { user } = render(<DatePicker aria-label="Entrega" defaultValue={new Date(2027, 0, 15)} min={new Date(2027, 0, 10)} />);
    await user.click(screen.getByRole("button", { name: /Entrega/ }));
    expect(screen.getByRole("button", { name: /^sábado, 9 de janeiro/ })).toHaveProperty("disabled", true);
    await user.click(screen.getByRole("button", { name: /20 de janeiro/ }));
    expect(screen.queryByRole("grid")).toBeNull();
    expect(screen.getByRole("button", { name: /Entrega.*20 de jan/ })).toBeTruthy();
  });
});

describe("período", () => {
  const jan = (d: number) => new Date(2027, 0, d);
  const at = (d: number, m = "janeiro") => screen.getByRole("button", { name: new RegExp(`, ${d} de ${m} de 2027`) });

  it("dois cliques formam o período, em qualquer ordem, e só então avisa", async () => {
    const change = vi.fn();
    const { user } = render(<RangeCalendar defaultValue={{ start: jan(4), end: jan(6) }} onValueChange={change} />);
    expect(screen.getByText("3 dias")).toBeTruthy();
    await user.click(at(20));
    expect(change).not.toHaveBeenCalled();
    expect(screen.getByText("Agora escolha o último dia")).toBeTruthy();
    await user.click(at(10));
    expect(change).toHaveBeenCalledExactlyOnceWith({ start: jan(10), end: jan(20) });
    expect(at(10).getAttribute("aria-label")).toMatch(/início do período/);
    expect(at(20).getAttribute("aria-label")).toMatch(/fim do período/);
    expect(screen.getAllByRole("gridcell", { selected: true })).toHaveLength(11);
    await user.click(screen.getByRole("button", { name: "Limpar" }));
    expect(change).toHaveBeenLastCalledWith(null);
  });

  it("atravessa meses pelo teclado, com prévia, e Esc cancela só a escolha", async () => {
    const change = vi.fn();
    const { user } = render(<RangeCalendar months={1} defaultValue={{ start: jan(30), end: jan(31) }} onValueChange={change} />);
    at(30).focus();
    await user.keyboard("{Enter}{ArrowRight}{ArrowRight}");
    expect(document.activeElement).toBe(at(1, "fevereiro"));
    expect(screen.getAllByRole("gridcell", { selected: true })).toHaveLength(1);
    await user.keyboard("{Escape}");
    expect(change).not.toHaveBeenCalled();
    await user.keyboard("{Enter}{ArrowRight}{Enter}");
    expect(change).toHaveBeenLastCalledWith({ start: new Date(2027, 1, 1), end: new Date(2027, 1, 2) });
  });

  it("não abre em um mês todo indisponível", () => {
    render(<RangeCalendar max={jan(20)} defaultValue={{ start: jan(5), end: jan(6) }} />);
    expect(screen.getByText("dezembro de 2026")).toBeTruthy();
    expect(screen.queryByText("fevereiro de 2027")).toBeNull();
  });

  it("campo: atalho, limites, formulário e foco de volta", async () => {
    const presets = [{ label: "Primeira semana", range: { start: jan(1), end: jan(7) } }, { label: "Fora", range: { start: jan(1), end: jan(30) } }];
    const { user, container } = render(<form><Field label="Férias"><DateRangePicker startName="de" endName="ate" max={jan(25)} defaultValue={{ start: jan(8), end: jan(9) }} presets={presets} /></Field></form>);
    const b = screen.getByRole("button", { name: /Férias/ });
    await user.click(b);
    expect(at(26)).toHaveProperty("disabled", true);
    expect(screen.getByRole("button", { name: "Fora" })).toHaveProperty("disabled", true);
    await user.click(screen.getByRole("button", { name: "Primeira semana" }));
    expect(screen.queryByRole("grid")).toBeNull();
    expect(document.activeElement).toBe(b);
    expect(Object.fromEntries(new FormData(container.querySelector("form")!))).toEqual({ de: "2027-01-01", ate: "2027-01-07" });
  });
});

describe("navegação e camadas", () => {
  it("Tabs trocam com setas", async () => {
    const { user } = render(<Tabs defaultValue="a"><TabList aria-label="x"><Tab value="a">A</Tab><Tab value="b">B</Tab></TabList><TabPanel value="a">um</TabPanel><TabPanel value="b">dois</TabPanel></Tabs>);
    screen.getByRole("tab", { name: "A" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tabpanel").textContent).toBe("dois");
  });

  it("Menu abre, executa e devolve o foco", async () => {
    const run = vi.fn();
    const { user } = render(<Menu trigger={<Button>Ações</Button>}><MenuItem>Editar</MenuItem><MenuItem onSelect={run}>Duplicar</MenuItem></Menu>);
    const b = screen.getByRole("button", { name: "Ações" });
    await user.click(b);
    expect(document.activeElement?.textContent).toBe("Editar");
    await user.keyboard("{ArrowDown}{Enter}");
    expect(run).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(b);
  });

  it("Pagination mostra intervalos sem esconder uma página só", () => {
    const { container, rerender } = rtl(<Pagination count={12} page={6} />);
    expect(container.textContent).toBe("1…567…12");
    rerender(<Pagination count={12} page={4} />);
    expect(container.textContent).toBe("12345…12");
    rerender(<Pagination count={3} page={2} />);
    expect(container.textContent).toBe("123");
  });

  it("Pagination limita a página ao total quando os resultados mudam", () => {
    const { container, rerender } = rtl(<Pagination count={1_000_000_000} page={80} siblings={0} />);
    expect(container.textContent).toBe("1…80…1000000000");
    rerender(<Pagination count={2} page={80} />);
    expect(container.querySelector('[aria-current="page"]')?.textContent).toBe("2");
    rerender(<Pagination count={0} />);
    expect(container.querySelectorAll("button:enabled")).toHaveLength(0);
  });

  it("Dialog fecha e Chip remove", async () => {
    const gone = vi.fn();
    function T() {
      const [o, s] = useState(true);
      return <><Dialog open={o} onClose={() => s(false)} title="Excluir?" /><Chip onRemove={gone}>design</Chip></>;
    }
    const { user } = render(<T />);
    const d = screen.getByRole("dialog", { name: "Excluir?" });
    await user.click(within(d).getByRole("button", { name: "Fechar" }));
    await waitFor(() => expect(d.hasAttribute("open")).toBe(false));
    await user.click(screen.getByRole("button", { name: "Remover design", hidden: true }));
    expect(gone).toHaveBeenCalled();
  });

  it("toast aparece, tem ação e some", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const undo = vi.fn();
    function T() {
      const { toast } = useToast();
      return <Button onClick={() => toast({ title: "Arquivada", duration: 1000, action: { label: "Desfazer", onClick: undo } })}>Ir</Button>;
    }
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { container } = rtl(<RelevoProvider><T /></RelevoProvider>);
    await user.click(screen.getByRole("button", { name: "Ir" }));
    expect(container.querySelector(".rv-toast")).toBeTruthy();
    fireEvent.click(screen.getByText("Desfazer"));
    expect(undo).toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Ir" }));
    await vi.advanceTimersByTimeAsync(1500);
    await waitFor(() => expect(container.querySelector(".rv-toast")).toBeNull());
    vi.useRealTimers();
  });
});

it("textos internos trocam de idioma", () => {
  rtl(<RelevoProvider labels={labelsEn} locale="en-US"><Pagination count={3} /><Calendar defaultValue={new Date(2027, 0, 1)} /></RelevoProvider>);
  expect(screen.getByRole("button", { name: "Next" })).toBeTruthy();
  expect(screen.getByText("January 2027")).toBeTruthy();
});

it("a API pública não muda sem querer", () => {
  expect(Object.keys(R).sort()).toMatchSnapshot();
});

describe("cartões", () => {
  it("MediaCard: o título é o link e o botão do rodapé continua independente", async () => {
    const save = vi.fn();
    const { user } = render(<R.MediaCard media={<img src="x.png" alt="Vista" />} title="Chalé" href="#chale" footer={<Button onClick={save}>Salvar</Button>} />);
    expect(screen.getByRole("heading", { name: "Chalé", level: 3 })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Chalé" }).getAttribute("href")).toBe("#chale");
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(save).toHaveBeenCalledOnce();
  });

  it("StatCard: tom segue a direção e invert troca; pontos legíveis em texto", () => {
    render(
      <>
        <R.StatCard label="Receita" value="10" change="+5%" trend="up" data={[{ label: "jan", value: 1 }, { label: "fev", value: 2 }]} format={(v) => `R$ ${v}`} />
        <R.StatCard label="Custo" value="10" change="+6%" trend="up" invert data={[{ label: "jan", value: 3 }]} />
        <R.StatCard label="Igual" value="1" data={[{ label: "a", value: 4 }, { label: "b", value: 4 }]} />
      </>,
    );
    expect(screen.getByText("+5%").className).toContain("rv-tone--success");
    expect(screen.getByText("+6%").className).toContain("rv-tone--danger");
    expect(screen.getByRole("group", { name: "Receita" }).textContent).toContain("jan: R$ 1; fev: R$ 2");
    expect(screen.getByRole("group", { name: "Custo" }).querySelector("svg.rv-spark, .rv-spark")).toBeNull();
    expect(screen.getByRole("group", { name: "Igual" }).innerHTML).not.toContain("NaN");
  });
});

describe("movimento", () => {
  it("aviso sai de cena antes de sumir e o limite é de quatro", async () => {
    function T() {
      const { toast } = useToast();
      return <Button onClick={() => toast({ title: "Oi", duration: 0 })}>Ir</Button>;
    }
    const { user, container } = render(<T />);
    for (let i = 0; i < 5; i++) await user.click(screen.getByRole("button", { name: "Ir" }));
    expect(container.querySelectorAll('.rv-toast-slot[data-state="out"]')).toHaveLength(1);
    await waitFor(() => expect(container.querySelectorAll(".rv-toast")).toHaveLength(4));
  });

  it("a janela mantém o conteúdo enquanto fecha", () => {
    const ui = (item: string | null) => <Dialog open={item !== null} onClose={() => {}} title={item ?? ""}>{item}</Dialog>;
    const { container, rerender } = rtl(ui("Fatura 12"));
    rerender(ui(null));
    expect(container.querySelector("h2")!.textContent).toBe("Fatura 12");
    rerender(ui("Fatura 13"));
    expect(container.querySelector("h2")!.textContent).toBe("Fatura 13");
  });

  it("Stepper não anima ao carregar e guarda o sentido", () => {
    const ui = (n: number) => <R.Stepper steps={[{ label: "A" }, { label: "B" }, { label: "C" }]} active={n} />;
    const { container, rerender } = rtl(ui(1));
    const ol = container.querySelector("ol")!;
    expect(ol.dataset.step).toBeUndefined();
    rerender(ui(2));
    expect(ol.dataset.step).toBe("next");
    rerender(ui(0));
    expect(ol.dataset.step).toBe("prev");
  });
});

describe("layout", () => {
  const css = (el: Element | null) => (el as HTMLElement).style;

  it("valor único vira estilo; por faixa vira quatro variáveis completas", () => {
    const { container } = rtl(<><R.Grid columns={3} /><R.Grid columns={{ sm: 2, lg: 4 }} gap={{ base: 2, md: 6 }} /></>);
    const [a, b] = Array.from(container.querySelectorAll(".rv-grid"));
    expect(css(a!).gridTemplateColumns).toMatch(/^repeat\(3, minmax\(0(px)?, 1fr\)\)$/);
    expect(a!.hasAttribute("data-rv-r")).toBe(false);
    expect(b!.getAttribute("data-rv-r")).toBe("cols gap");
    const v = (k: string) => css(b!).getPropertyValue(`--rv-l-${k}`);
    expect(["base", "sm", "md", "lg"].map((x) => v(`cols-${x}`))).toEqual([1, 2, 2, 4].map((n) => `repeat(${n}, minmax(0, 1fr))`));
    expect(["base", "sm", "md", "lg"].map((x) => v(`gap-${x}`))).toEqual(["8px", "8px", "24px", "24px"]);
  });

  it("toda marca responsiva tem regra nas quatro faixas do CSS", async () => {
    const { readFile } = await import("node:fs/promises");
    const sheet = await readFile("src/styles/5-layout.css", "utf8");
    for (const f of ["src/components/Layout.tsx"]) {
      const keys = new Set(Array.from((await readFile(f, "utf8")).matchAll(/rule\("\w+", "(\w+)"/g), (m) => m[1]));
      expect(keys.size).toBeGreaterThan(7);
      for (const k of keys) for (const bp of ["base", "sm", "md", "lg"]) expect(sheet, `${k}-${bp}`).toContain(`var(--rv-l-${k}-${bp})`);
    }
  });

  it("PageLayout cria só as colunas pedidas e inverte o lado com a ordem de leitura", () => {
    const cols = (c: HTMLElement) => css(c.querySelector(".rv-page")).getPropertyValue("--cols");
    const one = rtl(<R.PageLayout>oi</R.PageLayout>).container;
    expect(cols(one)).toBe("minmax(0, 1fr)");
    expect(screen.getByRole("main").textContent).toBe("oi");
    const three = rtl(<R.PageLayout sidebar="menu" aside="extra" sidebarSide="right" sidebarWidth={200}>meio</R.PageLayout>).container;
    expect(cols(three)).toBe("280px minmax(0, 1fr) 200px");
    expect(three.textContent).toBe("extrameiomenu");
  });
});

describe("OTPInput", () => {
  const box = () => screen.getByLabelText("PIN") as HTMLInputElement;

  it("filtra, avisa ao completar e envia no formulário", async () => {
    const done = vi.fn();
    const { user, container } = render(<form><R.OTPInput aria-label="PIN" name="pin" onComplete={done} /></form>);
    await user.click(box());
    await user.keyboard("1a2-3");
    expect(box().value).toBe("123");
    expect(done).not.toHaveBeenCalled();
    await user.keyboard("4");
    expect(done).toHaveBeenCalledExactlyOnceWith("1234");
    await user.keyboard("9");
    expect(box().value).toBe("1234");
    expect(done).toHaveBeenCalledOnce();
    expect(new FormData(container.querySelector("form")!).get("pin")).toBe("1234");
  });

  it("cola com espaços e traços e corta o excesso", async () => {
    const done = vi.fn();
    const { user } = render(<R.OTPInput aria-label="PIN" length={6} onComplete={done} />);
    await user.click(box());
    await user.paste("481 - 0937");
    expect(box().value).toBe("481093");
    expect(done).toHaveBeenCalledWith("481093");
  });

  it("setas escolhem a casa, digitar substitui e apagar funciona no meio e no fim", async () => {
    const { user } = render(<R.OTPInput aria-label="PIN" defaultValue="1234" />);
    box().focus();
    await user.keyboard("{Home}{ArrowRight}9");
    expect(box().value).toBe("1934");
    await user.keyboard("8");
    expect(box().value).toBe("1984");
    await user.keyboard("{End}{Backspace}{Backspace}");
    expect(box().value).toBe("19");
    await user.keyboard("77{Home}{Delete}");
    expect(box().value).toBe("977");
  });

  it("letras viram maiúsculas, máscara esconde e Field conecta o erro", async () => {
    const { user, container } = render(<Field label="PIN" error="Incorreto"><R.OTPInput type="alphanumeric" mask /></Field>);
    await user.click(box());
    await user.keyboard("a7");
    expect(box().value).toBe("A7");
    expect(box().type).toBe("password");
    expect(container.querySelector(".rv-otp__cells")!.textContent).toBe("");
    expect(box().getAttribute("aria-invalid")).toBe("true");
  });
});

it("gradient={false} marca o acabamento e vale para providers de dentro", () => {
  const { container } = rtl(<RelevoProvider gradient={false}><RelevoProvider theme="onix" /><RelevoProvider gradient /></RelevoProvider>);
  const marks = Array.from(container.querySelectorAll("[data-rv-theme]"), (e) => e.getAttribute("data-rv-finish"));
  expect(marks).toEqual(["solid", "solid", null]);
});

describe("Rating", () => {
  it("escolhe, limpa ao repetir e envia no formulário", async () => {
    const change = vi.fn();
    const { user, container } = render(<form><Field label="Nota"><R.Rating name="nota" clearable onValueChange={change} describe={(v) => (v === 4 ? "Muito bom" : "")} /></Field></form>);
    const data = () => new FormData(container.querySelector("form")!).get("nota");
    expect(screen.getByRole("radiogroup", { name: "Nota" })).toBeTruthy();
    expect(data()).toBeNull();
    await user.click(screen.getByRole("radio", { name: "4 estrelas, Muito bom" }));
    expect(change).toHaveBeenLastCalledWith(4);
    expect(data()).toBe("4");
    await user.click(screen.getByRole("radio", { name: /4 estrelas/ }));
    expect(change).toHaveBeenLastCalledWith(null);
    expect(data()).toBeNull();
    expect(screen.getByRole("radio", { name: "1 estrela" })).toBeTruthy();
  });

  it("meia nota tem dois alvos por estrela", async () => {
    const change = vi.fn();
    const { user } = render(<R.Rating aria-label="Filme" precision={0.5} onValueChange={change} />);
    expect(screen.getAllByRole("radio")).toHaveLength(10);
    await user.click(screen.getByRole("radio", { name: "2,5 estrelas" }));
    expect(change).toHaveBeenLastCalledWith(2.5);
  });

  it("números a partir de zero distinguem zero de sem nota, com e sem controle", async () => {
    const { user } = render(<R.Rating aria-label="NPS" variant="number" min={0} max={10} />);
    const zero = () => screen.getByRole("radio", { name: "0 de 10" }) as HTMLInputElement;
    expect(screen.getAllByRole("radio")).toHaveLength(11);
    expect(zero().checked).toBe(false);
    await user.click(zero());
    expect(zero().checked).toBe(true);
    cleanup();
    const { rerender } = rtl(<R.Rating aria-label="NPS" variant="number" min={0} max={10} value={0} />);
    expect(zero().checked).toBe(true);
    rerender(<R.Rating aria-label="NPS" variant="number" min={0} max={10} value={null} />);
    expect(zero().checked).toBe(false);
  });

  it("somente leitura é uma imagem com a média", () => {
    render(<R.Rating aria-label="Hotel" readOnly value={4.3} showValue caption="128 avaliações" />);
    expect(screen.getByRole("img", { name: "Hotel, 4,3 de 5" })).toBeTruthy();
    expect(screen.queryByRole("radio")).toBeNull();
  });
});

describe("Combobox", () => {
  const options = [{ value: "ssa", label: "Salvador", group: "NE" }, { value: "sao", label: "São Paulo", keywords: "sampa", group: "SE" }, { value: "bhz", label: "Belo Horizonte", disabled: true, group: "SE" }];
  const box = () => screen.getByRole("combobox") as HTMLInputElement;

  it("busca sem acento e por termo extra, escolhe, limpa e desfaz texto solto", async () => {
    const change = vi.fn();
    const { user } = render(<Field label="Cidade"><R.Combobox options={options} onValueChange={change} /></Field>);
    expect(box().labels![0]!.textContent).toBe("Cidade");
    await user.click(box());
    expect(screen.getAllByRole("option")).toHaveLength(3);
    await user.keyboard("sao");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["São Paulo"]);
    await user.keyboard("{Enter}");
    expect(change).toHaveBeenLastCalledWith("sao");
    expect(box().value).toBe("São Paulo");
    await user.clear(box());
    await user.type(box(), "xyz");
    await user.tab();
    expect(box().value).toBe("São Paulo");
    await user.click(screen.getByRole("button", { name: "Limpar" }));
    expect(change).toHaveBeenLastCalledWith(null);
    expect(box().value).toBe("");
  });

  it("várias escolhas: alterna, respeita o máximo, cria e remove com Backspace", async () => {
    const change = vi.fn();
    const create = vi.fn();
    const { user, container } = render(<form><R.MultiCombobox aria-label="Tags" name="tag" max={2} options={["A1", "B1", "C1"].map((v) => ({ value: v, label: v }))} onValueChange={change} onCreate={create} /></form>);
    await user.click(box());
    await user.click(screen.getByRole("option", { name: "A1" }));
    await user.click(screen.getByRole("option", { name: "B1" }));
    await user.click(screen.getByRole("option", { name: "C1" }));
    expect(change).toHaveBeenLastCalledWith(["A1", "B1"]);
    expect(new FormData(container.querySelector("form")!).getAll("tag")).toEqual(["A1", "B1"]);
    await user.type(box(), "Novo{Enter}");
    expect(create).toHaveBeenCalledWith("Novo");
    await user.keyboard("{Backspace}");
    expect(change).toHaveBeenLastCalledWith(["A1"]);
  });

  it("busca do servidor não filtra no navegador e mostra carregamento", async () => {
    const search = vi.fn();
    const change = vi.fn();
    const { user } = render(<R.Combobox aria-label="X" filter={false} loading options={options} onSearch={search} onValueChange={change} />);
    await user.type(box(), "zz");
    expect(search).toHaveBeenLastCalledWith("zz");
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText("Carregando")).toBeTruthy();
    expect(box().hasAttribute("aria-activedescendant")).toBe(false);
    await user.keyboard("{ArrowDown}{Enter}");
    expect(change).not.toHaveBeenCalled();
    expect(box().value).toBe("zz");
  });

  it("mantém o rótulo escolhido quando o servidor limpa os resultados", async () => {
    function Search() {
      const [results, setResults] = useState<typeof options>([]);
      return <R.Combobox aria-label="Cidade" filter={false} options={results} onSearch={(q) => setResults(q ? options.slice(0, 1) : [])} />;
    }
    const { user } = render(<Search />);
    await user.type(box(), "a{Enter}");
    expect(box().value).toBe(options[0]!.label);
    await user.click(screen.getByRole("button", { name: "Limpar" }));
    expect(box().value).toBe("");
  });
});

describe("senha", () => {
  it("passwordScore ordena senhas óbvias e fortes", () => {
    const s = R.passwordScore;
    expect(s("")).toBe(0);
    for (const p of ["Senha123", "aaaaaaaaaaaa", "123456789", "qwerty1!"]) expect(s(p), p).toBe(1);
    expect(s("girassol7")).toBe(2);
    expect(s("correto cavalo bateria grampo")).toBe(4);
    expect(s("Xk9#mP2q")).toBeGreaterThanOrEqual(3);
  });

  it("mostra força e regras conforme a pessoa digita, e avisa em texto", async () => {
    const { user, container } = render(<Field label="Senha"><Input type="password" strength rules /></Field>);
    const met = () => container.querySelectorAll(".rv-pass__rules .is-ok").length;
    expect(met()).toBe(0);
    await user.type(screen.getByLabelText("Senha"), "Xk9#mP2q!zLw");
    expect(met()).toBe(4);
    expect(screen.getByText("Força da senha: Forte")).toBeTruthy();
  });
});

describe("navegação e grupos", () => {
  it("Nav marca a página, abre o grupo que a contém e recolhe com nome acessível", () => {
    const ui = (collapsed: boolean) => (
      <R.Nav aria-label="App" current="/b" collapsed={collapsed}>
        <R.NavLink href="/a" icon="i">Início</R.NavLink>
        <R.NavGroup label="Mais"><R.NavLink href="/b">Dentro</R.NavLink></R.NavGroup>
      </R.Nav>
    );
    const { rerender } = rtl(ui(false));
    expect(screen.getByRole("link", { name: "Dentro" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("button", { name: "Mais" }).getAttribute("aria-expanded")).toBe("true");
    rerender(ui(true));
    expect(screen.getByRole("button", { name: "Mais" }).getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("link", { name: "Início" })).toBeTruthy();
  });

  it("InputGroup: o rótulo vale para o campo e o seletor mantém o próprio nome", () => {
    render(<Field label="Valor"><R.InputGroup><Select aria-label="Moeda" defaultValue="r" options={[{ value: "r", label: "R$" }]} /><Input /></R.InputGroup></Field>);
    expect(screen.getByLabelText("Valor").tagName).toBe("INPUT");
    expect(screen.getByRole("combobox", { name: "Moeda: R$" })).toBeTruthy();
    const ids = Array.from(document.querySelectorAll("[id]"), (e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("Link externo e SocialButton têm nomes completos", () => {
    render(<><R.Link href="https://x.dev" external>Guia</R.Link><R.SocialButton provider="github" iconOnly action="signin" /></>);
    const a = screen.getByRole("link", { name: /Guia ?\(abre em nova aba\)/ });
    expect(a.getAttribute("rel")).toContain("noopener");
    expect(screen.getByRole("button", { name: "Entrar com GitHub" })).toBeTruthy();
  });
});

describe("List", () => {
  it("anuncia a lista e os grupos, e usa <ol> quando numerada", () => {
    render(<R.List aria-label="Ajustes"><R.ListSection title="Conta"><R.ListItem>Senha</R.ListItem><R.ListItem>Idioma</R.ListItem></R.ListSection></R.List>);
    expect(screen.getByRole("list", { name: "Conta" }).querySelectorAll("li")).toHaveLength(2);
    render(<R.List marker="number" aria-label="Passos"><R.ListItem title="Um" /></R.List>);
    expect(screen.getByRole("list", { name: "Passos" }).tagName).toBe("OL");
  });

  it("o título é o link, com a descrição como complemento e o controle à parte", async () => {
    const open = vi.fn((e: { preventDefault(): void }) => e.preventDefault());
    const toggle = vi.fn();
    const { user } = render(<R.List><R.ListItem href="/a" onClick={open} selected title="Contrato" description="Editado hoje" action={<R.Button onClick={toggle}>Baixar</R.Button>} /></R.List>);
    const link = screen.getByRole("link", { name: "Contrato" });
    expect(link.getAttribute("aria-current")).toBe("true");
    expect(document.getElementById(link.getAttribute("aria-describedby")!)!.textContent).toBe("Editado hoje");
    expect(link.contains(screen.getByRole("button", { name: "Baixar" }))).toBe(false);
    await user.click(screen.getByRole("button", { name: "Baixar" }));
    expect(toggle).toHaveBeenCalledOnce();
    expect(open).not.toHaveBeenCalled();
    await user.click(link);
    expect(open).toHaveBeenCalledOnce();
  });

  it("com onClick vira botão, e desabilitado não responde nem leva a lugar nenhum", async () => {
    const click = vi.fn();
    const { user } = render(<R.List><R.ListItem title="Abrir" onClick={click} /><R.ListItem title="Fechado" disabled onClick={click} /><R.ListItem title="Arquivo" disabled href="/x" onClick={click} /></R.List>);
    await user.click(screen.getByRole("button", { name: "Abrir" }));
    await user.click(screen.getByRole("button", { name: "Fechado" }));
    const off = screen.getByRole("link", { name: "Arquivo" });
    await user.click(off);
    expect(click).toHaveBeenCalledOnce();
    expect(off.hasAttribute("href")).toBe(false);
  });
});
