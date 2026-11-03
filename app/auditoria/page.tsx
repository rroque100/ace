import Link from "next/link";
import { Lock, BarChart3 } from "lucide-react";
import { AppShell } from "../components/app-shell";
import { AuditExplorer } from "../components/audit-explorer";
import { getSessionUser } from "@/lib/auth";
import { C } from "@/app/components/estilos-comunes";

export default async function AuditoriaPage() {
  const user = await getSessionUser();
  const isAdmin = Boolean(user?.isAdmin);

  return (
    <AppShell
      active="auditoria"
      action={
        <Link className={C.secondaryButton} href="/metricas">
          <BarChart3 size={17} />
          Ver monitoreo
        </Link>
      }
      eyebrow="Gobernanza"
      title="Auditoría del sistema"
    >
      <section className={C.singleWorkspace}>
        {isAdmin ? (
          <AuditExplorer />
        ) : (
          <div className={C.emptyState}>
            <Lock size={20} />
            <p>El registro de auditoría está reservado a administradores.</p>
            <Link className={C.primaryButton} href="/chat">
              Ir al chat
            </Link>
          </div>
        )}
      </section>
    </AppShell>
  );
}
