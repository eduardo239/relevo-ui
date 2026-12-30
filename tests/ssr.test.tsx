// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import { Button, Calendar, Dialog, Knob, RelevoProvider, Select, Tab, TabList, Tabs, Tooltip, Upload } from "relevo-ui";

it("renderiza no servidor sem window", () => {
  const html = renderToString(
    <RelevoProvider theme="auto">
      <Select aria-label="x" options={[{ value: "a", label: "A" }]} />
      <Upload multiple accept="image/*" name="fotos" />
      <Knob aria-label="k" /><Calendar /><Dialog open={false} onClose={() => {}} title="t" />
      <Tooltip content="dica"><Button>b</Button></Tooltip>
      <Tabs defaultValue="a"><TabList><Tab value="a">A</Tab></TabList></Tabs>
    </RelevoProvider>,
  );
  expect(html).toContain('data-rv-theme="auto"');
});
