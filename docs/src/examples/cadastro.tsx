// Cadastro em etapas
import { useState } from "react";
import { Alert, Button, Card, Checkbox, DatePicker, Field, Heading, Input, Radio, RadioGroup, RelevoProvider, SegmentedControl, Stack, Stepper, Text } from "relevo-ui";
import { ArrowLeft, ArrowRight, AtSign } from "lucide-react";

const steps = [{ label: "Conta" }, { label: "Plano" }, { label: "Início" }];

export default function SignUp() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [plan, setPlan] = useState("time");
  const [start, setStart] = useState<Date | null>(null);
  const [terms, setTerms] = useState(false);

  const errors = [
    { email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "Digite um e-mail completo." },
    {},
    { start: start ? undefined : "Escolha quando começar.", terms: terms ? undefined : "Aceite os termos para continuar." },
  ][step] as { email?: string; start?: string; terms?: string };

  function next() {
    if (Object.values(errors).some(Boolean)) return setTried(true);
    setTried(false);
    setStep(step + 1);
  }

  return (
    <RelevoProvider theme="mochi" page={false} style={{ background: "var(--rv-backdrop)", padding: "36px 20px", display: "grid", justifyItems: "center" }}>
      <Card level={4} style={{ width: "min(480px, 100%)", gap: 26, padding: 26 }}>
        <Heading level={3} size="lg">Crie o seu espaço</Heading>
        <Stepper steps={steps} active={step} />

        {step === 0 && (
          <Stack gap={5}>
            <Field label="E-mail" required error={tried && errors.email}>
              <Input type="email" autoComplete="email" startIcon={<AtSign />} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com.br" />
            </Field>
            <Field label="Como você vai usar?">
              <SegmentedControl aria-label="Tipo de uso" fullWidth options={[{ value: "trabalho", label: "Trabalho" }, { value: "estudo", label: "Estudo" }, { value: "pessoal", label: "Pessoal" }]} />
            </Field>
          </Stack>
        )}

        {step === 1 && (
          <RadioGroup label="Escolha um plano" value={plan} onValueChange={setPlan}>
            <Radio value="solo" label="Solo" description="Grátis, para uma pessoa" />
            <Radio value="time" label="Time" description="R$ 39 por pessoa ao mês" />
            <Radio value="empresa" label="Empresa" description="Sob consulta" />
          </RadioGroup>
        )}

        {step === 2 && (
          <Stack gap={5}>
            <Field label="Data de início" required error={tried && errors.start}><DatePicker value={start} onValueChange={setStart} min={new Date()} /></Field>
            <Checkbox label="Li e aceito os termos de uso" description={tried ? errors.terms : undefined} checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          </Stack>
        )}

        {step === 3 && <Alert tone="success" title="Tudo pronto">Enviamos um link de acesso para {email}.</Alert>}

        <Stack direction="row" justify="space-between">
          {step < 3 ? <Text size="sm" tone="soft">Etapa {step + 1} de 3</Text> : <span />}
          <Stack direction="row" gap={3}>
            {step > 0 && step < 3 && <Button variant="ghost" startIcon={<ArrowLeft />} onClick={() => setStep(step - 1)}>Voltar</Button>}
            {step < 3 ? (
              <Button variant="primary" endIcon={<ArrowRight />} onClick={next}>{step === 2 ? "Criar espaço" : "Continuar"}</Button>
            ) : (
              <Button onClick={() => setStep(0)}>Recomeçar</Button>
            )}
          </Stack>
        </Stack>
      </Card>
    </RelevoProvider>
  );
}
