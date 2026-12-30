import { createRef } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, expect, it, vi } from "vitest";
import { Field, labelsEn, RelevoProvider, Upload } from "relevo-ui";

const photo = new File(["img"], "praia.png", { type: "image/png" });
const pdf = new File(["pdf"], "Contrato.PDF", { type: "application/pdf" });
const text = new File(["txt"], "notas.txt", { type: "text/plain" });
const drop = (input: HTMLElement, ...files: File[]) => fireEvent.drop(input, { dataTransfer: { files, types: ["Files"] } });

afterEach(() => vi.unstubAllGlobals());

it("clicar em Escolher arquivos aciona o seletor nativo uma vez, mesmo sem o CSS da zona", async () => {
  const user = userEvent.setup();
  const click = vi.fn();
  const zone = (disabled: boolean) => (
    <Field label="Fotos do imóvel" disabled={disabled}><Upload multiple onClick={click} /></Field>
  );
  const { rerender, container } = render(zone(false));
  const input = screen.getByLabelText("Fotos do imóvel");
  await user.click(screen.getByText("Escolher arquivos"));
  expect(click).toHaveBeenCalledTimes(1);
  expect(click.mock.calls[0]![0].target).toBe(input);
  const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map(({ id }) => id)).toEqual([]);
  rerender(zone(true));
  await user.click(screen.getByText("Escolher arquivos"));
  expect(click).toHaveBeenCalledTimes(1);
});

it("liga o campo nativo ao Field e permite selecionar, substituir e remover pelo teclado", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const ref = createRef<HTMLInputElement>();
  render(<Field label="Documento" hint="Anexe o recibo" required>
    <Upload ref={ref} name="doc" onValueChange={change} />
  </Field>);
  const input = screen.getByLabelText(/Documento/);
  expect(ref.current).toBe(input);
  expect(input).toHaveProperty("required", true);
  expect(input.getAttribute("aria-describedby")).toContain(screen.getByText("Anexe o recibo").id);
  await user.tab();
  expect(document.activeElement).toBe(input);
  await user.upload(input, text);
  expect(change).toHaveBeenLastCalledWith([text]);
  await user.upload(input, pdf);
  expect(change).toHaveBeenLastCalledWith([pdf]);
  expect(screen.queryByText(text.name)).toBeNull();
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remover Contrato.PDF" }));
  await user.keyboard("{Enter}");
  expect(change).toHaveBeenLastCalledWith([]);
  expect(document.activeElement).toBe(input);
  expect(ref.current!.files).toHaveLength(0);
  await user.upload(input, pdf);
  expect(change).toHaveBeenLastCalledWith([pdf]);
});

it("acumula lotes e separa recusas por formato, tamanho e quantidade", async () => {
  const change = vi.fn();
  const reject = vi.fn();
  const large = new File(["1234"], "grande.jpg", { type: "image/jpeg" });
  const other = new File(["img"], "outra.png", { type: "image/png" });
  render(<Upload multiple preview={false} accept=".pdf, image/*" maxSize={3} maxFiles={2} onValueChange={change} onReject={reject} />);
  const input = screen.getByLabelText("Escolher arquivos");
  fireEvent.dragOver(input, { dataTransfer: { types: ["Files"] } });
  expect(input.parentElement?.classList.contains("is-dragging")).toBe(true);
  drop(input, pdf);
  expect(input.parentElement?.classList.contains("is-dragging")).toBe(false);
  drop(input, text, large, photo, other);
  expect(change).toHaveBeenLastCalledWith([pdf, photo]);
  expect(reject).toHaveBeenCalledWith([
    { file: text, reason: "type" }, { file: large, reason: "size" }, { file: other, reason: "count" },
  ]);
  const alert = screen.getByRole("alert");
  expect(input.getAttribute("aria-describedby")).toContain(alert.id);
  expect(alert.textContent).toContain("grande.jpg");
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  await userEvent.click(screen.getByRole("button", { name: "Remover Contrato.PDF" }));
  expect(change).toHaveBeenLastCalledWith([photo]);
  expect(screen.queryByRole("alert")).toBeNull();
});

it("mantém o último arquivo válido e recusa anexos extras na seleção única", () => {
  const change = vi.fn();
  const reject = vi.fn();
  render(<Upload accept="image/png,application/pdf" onReject={reject} onValueChange={change} />);
  const input = screen.getByLabelText("Escolher arquivo");
  drop(input, pdf, photo);
  expect(reject).toHaveBeenCalledWith([{ file: photo, reason: "count" }]);
  drop(input, text);
  expect(change).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("listitem").textContent).toContain(pdf.name);
  expect(screen.getByRole("alert").textContent).toContain("Tipo de arquivo");
});

it("respeita o valor controlado e o disabled herdado, inclusive ao soltar arquivos", async () => {
  const change = vi.fn();
  const field = (disabled: boolean) => <Field label="Recibo" disabled={disabled}>
    <Upload value={[pdf]} onValueChange={change} />
  </Field>;
  const { rerender } = render(field(true));
  const input = screen.getByLabelText("Recibo");
  drop(input, photo);
  await userEvent.click(screen.getByRole("button", { name: /Remover/ }));
  expect(change).not.toHaveBeenCalled();
  rerender(field(false));
  drop(input, photo);
  expect(change).toHaveBeenCalledWith([photo]);
  expect(screen.getByRole("listitem").textContent).toContain(pdf.name);
  expect(screen.queryByText(photo.name)).toBeNull();
});

it("amplia miniaturas, libera URLs locais e não pré-visualiza documentos ou SVG", async () => {
  const create = vi.fn(() => "blob:local");
  const revoke = vi.fn();
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL = create;
    static revokeObjectURL = revoke;
  });
  const svg = new File(["<svg/>"], "logo.svg", { type: "image/svg+xml" });
  const { rerender, unmount } = render(<Upload multiple value={[photo, pdf, svg]} />);
  expect(create).toHaveBeenCalledTimes(1);
  const thumbnail = screen.getByRole("button", { name: "Visualizar praia.png" });
  expect(thumbnail.querySelector("img")?.width).toBe(54);
  expect(thumbnail.querySelector("img")?.height).toBe(54);
  await userEvent.click(thumbnail);
  const dialog = screen.getByRole("dialog", { name: "praia.png" });
  expect(within(dialog).getByRole("img").getAttribute("src")).toBe("blob:local");
  await userEvent.click(within(dialog).getByRole("button", { name: "Fechar" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  rerender(<Upload value={[photo]} preview={false} />);
  expect(revoke).toHaveBeenCalledWith("blob:local");
  expect(screen.queryByRole("button", { name: /Visualizar/ })).toBeNull();
  rerender(<Upload value={[photo]} />);
  unmount();
  expect(revoke).toHaveBeenCalledTimes(2);
});

it("acompanha o reset do formulário e preserva um reset cancelado", async () => {
  const { container } = render(<form><Upload accept=".pdf" multiple /></form>);
  const form = container.querySelector("form")!;
  drop(screen.getByLabelText("Escolher arquivos"), pdf, text);
  form.addEventListener("reset", (event) => event.preventDefault(), { once: true });
  form.reset();
  await Promise.resolve();
  expect(screen.getByRole("listitem")).toBeTruthy();
  form.reset();
  await waitFor(() => expect(screen.queryByRole("listitem")).toBeNull());
  expect(screen.queryByRole("alert")).toBeNull();
});

it("traduz as mensagens e mantém controles acessíveis", async () => {
  const { container } = render(<RelevoProvider labels={labelsEn} locale="en-US">
    <Upload accept=".pdf" multiple />
  </RelevoProvider>);
  drop(screen.getByLabelText("Choose files"), pdf, text);
  expect(screen.getByText(/File type not allowed/).closest('[role="alert"]')).toBeTruthy();
  expect(screen.getByRole("button", { name: "Remove Contrato.PDF" })).toBeTruthy();
  const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map(({ id }) => id)).toEqual([]);
});
