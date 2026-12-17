import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Link from "next/link";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nexova",
  description: "Consultora de recursos humanos y adquisición de talento",
  url: "https://nexova.com",
  foundingDate: "2011",
  address: [
    {
      "@type": "PostalAddress",
      addressCountry: "ES",
      addressLocality: "Valencia",
      addressRegion: "Comunidad Valenciana",
    },
    {
      "@type": "PostalAddress",
      addressCountry: "US",
      addressLocality: "Miami",
      addressRegion: "Florida",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+34-960-123-456",
    contactType: "customer service",
    availableLanguage: ["Spanish", "English"],
  },
  sameAs: ["https://linkedin.com/company/nexova", "https://instagram.com/nexova"],
};

const services = [
  {
    title: "Headhunting Ejecutivo",
    items: ["Búsqueda y selección de perfiles ejecutivos y mandos medios", "Proceso personalizado con garantía de reemplazo"],
  },
  {
    title: "Outsourcing de Atención al Cliente",
    items: ["Equipos especializados para empresas tecnológicas", "Formación continua y supervisión dedicada"],
  },
  {
    title: "Formación Corporativa",
    items: ["Programas de soft skills y liderazgo", "Cursos presenciales y en línea adaptados a cada organización"],
  },
];

const whyNexova = [
  "12 años de experiencia en el mercado latinoamericano",
  "Presencia regional: España y Estados Unidos",
  "+500 procesos exitosos de selección completados",
  "Especialización sectorial en tecnología, retail y finanzas",
];

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Nexova: consultora de recursos humanos y adquisición de talento para empresas de tecnología, retail y servicios financieros.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <SiteHeader />
      <main>
        <section id="inicio" className="bg-gradient-to-b from-teal-50 to-white px-6 py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Construimos equipos excepcionales para empresas en crecimiento
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Consultora de recursos humanos y adquisición de talento con más de 10 años ayudando a empresas de tecnología,
              retail y servicios financieros a encontrar y desarrollar el mejor talento.
            </p>
            <Link
              href="/talento"
              className="mt-10 inline-block rounded-md bg-teal-700 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Únete a nuestro banco de talento
            </Link>
          </div>
        </section>

        <section id="servicios" aria-labelledby="servicios-titulo" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 id="servicios-titulo" className="text-center text-3xl font-bold text-slate-900">
              Nuestros servicios
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="rounded-lg border border-slate-200 p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="por-que-titulo" className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 id="por-que-titulo" className="text-center text-3xl font-bold text-slate-900">
              ¿Por qué Nexova?
            </h2>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {whyNexova.map((reason) => (
                <li key={reason} className="rounded-lg bg-white p-6 text-lg font-medium text-slate-800 shadow-sm">
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contacto" aria-labelledby="contacto-titulo" className="px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="contacto-titulo" className="text-3xl font-bold text-slate-900">
              Contacto
            </h2>
            <ul className="mt-8 space-y-3 text-lg text-slate-700">
              <li>
                Email:{" "}
                <a className="font-medium text-teal-700 hover:underline" href="mailto:contacto@nexova.com">
                  contacto@nexova.com
                </a>
              </li>
              <li>
                Valencia:{" "}
                <a className="font-medium text-teal-700 hover:underline" href="tel:+34960123456">
                  +34 960 123 456
                </a>
              </li>
              <li>
                Miami:{" "}
                <a className="font-medium text-teal-700 hover:underline" href="tel:+13055550191">
                  +1 305 555 0191
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
