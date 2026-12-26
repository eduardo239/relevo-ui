// PIN com conferência automática
import { useState } from "react";
import { Field, OTPInput, useToast } from "relevo-ui";

export default function Demo() {
  const [pin, setPin] = useState("");
  const [wrong, setWrong] = useState(false);
  const { toast } = useToast();

  function check(code: string) {
    if (code === "2580") toast({ title: "PIN confirmado" });
    else {
      setWrong(true);
      setPin("");
    }
  }

  return (
    <Field label="Digite o seu PIN" hint="Neste exemplo, é 2580." error={wrong && "PIN incorreto. Tente de novo."}>
      <OTPInput
        mask
        value={pin}
        onValueChange={(v) => {
          setPin(v);
          if (v) setWrong(false);
        }}
        onComplete={check}
      />
    </Field>
  );
}
