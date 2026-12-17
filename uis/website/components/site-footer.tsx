export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2025 Nexova. Todos los derechos reservados.</p>
        <ul className="flex gap-4">
          <li>
            <a href="https://linkedin.com/company/nexova" className="hover:text-teal-700" rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://instagram.com/nexova" className="hover:text-teal-700" rel="noopener noreferrer" target="_blank">
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
