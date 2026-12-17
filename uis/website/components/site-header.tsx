import Link from "next/link";

const navItems = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Talento", href: "/talento" },
  { label: "Contacto", href: "/#contacto" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
          Nexova
        </Link>
        <ul className="flex items-center gap-6 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="transition-colors hover:text-teal-700">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
