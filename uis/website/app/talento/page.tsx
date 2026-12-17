import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import TalentForm from "@/components/talent-form";

export const metadata: Metadata = {
  title: "Banco de talento",
  description: "Regístrate en el banco de talento de Nexova para oportunidades en headhunting, outsourcing y formación corporativa.",
  alternates: { canonical: "/talento" },
};

export default function TalentoPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Únete a nuestro banco de talento</h1>
        <p className="mt-4 text-slate-600">
          Completa tus datos para que nuestro equipo de selección pueda considerar tu perfil para oportunidades actuales y futuras.
        </p>
        <div className="mt-10">
          <TalentForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
