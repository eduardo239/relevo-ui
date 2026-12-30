import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { expect, it } from "vitest";
import { Combobox, Field, MultiCombobox, NumberInput, OTPInput, RelevoProvider, Select } from "relevo-ui";

it("mantém os campos identificados e as referências ARIA válidas com a lista aberta", async () => {
  const user = userEvent.setup();
  const options = [{ value: "sp", label: "São Paulo" }, { value: "rj", label: "Rio de Janeiro" }];
  const { container } = render(
    <RelevoProvider>
      <Field label="Origem" required><Select options={options} /></Field>
      <Field label="Destino"><Combobox options={options} /></Field>
      <Field label="Escalas"><MultiCombobox options={options} defaultValue={["rj"]} /></Field>
      <Field label="Pessoas"><NumberInput defaultValue={2} /></Field>
      <Field label="Código"><OTPInput mask /></Field>
    </RelevoProvider>,
  );
  await user.click(screen.getByRole("combobox", { name: "Destino" }));
  // O jsdom não desenha a página. O contraste das cores é verificado em themes.test.ts.
  const { violations } = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
  expect(violations.map(({ id, nodes }) => ({ id, errors: nodes.map((n) => n.failureSummary) }))).toEqual([]);
});
