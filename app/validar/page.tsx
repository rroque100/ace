import Link from "next/link";
import { Bot, FileSearch } from "lucide-react";
import { AppShell } from "../components/app-shell";
import { ProcedureValidator } from "../components/procedure-validator";
import { C } from "@/app/components/estilos-comunes";

export default function ValidarPage() {
  return (
    <AppShell
      active="validar"
      action={
        <div className={C.buttonCluster}>
          <Link className={C.secondaryButton} href="/busqueda">
            <FileSearch size={17} />
            Consultas
          </Link>
          <Link className={C.secondaryButton} href="/chat">
            <Bot size={17} />
            Chat
          </Link>
        </div>
      }
      eyebrow="Validacion operativa"
      title="Agente de procedimiento"
    >
      <ProcedureValidator />
    </AppShell>
  );
}
