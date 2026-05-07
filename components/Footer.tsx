export function Footer() {
  return (
    <footer className="relative z-10 px-4 pb-10 pt-16">
      <div className="max-w-6xl mx-auto">
        <div className="divider-line mb-8" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7 rounded-lg overflow-hidden glass-strong flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(52,245,168,0.6),transparent_60%)]" />
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="relative"
              >
                <path
                  d="M2 7 C2 4 4 2 7 2 C10 2 12 4 12 7"
                  stroke="#34f5a8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="7" cy="9.5" r="1.6" fill="#34f5a8" />
              </svg>
            </div>
            <span className="font-medium text-white/90">Estia</span>
            <span className="text-white/35 text-sm ml-3">
              Asistente comercial inteligente para inmobiliarias.
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/55">
            <a href="#funcionalidades" className="hover:text-white/85">
              Funcionalidades
            </a>
            <a href="#arquitectura" className="hover:text-white/85">
              Arquitectura
            </a>
            <a href="#roadmap" className="hover:text-white/85">
              Roadmap
            </a>
            <a href="#contacto" className="hover:text-white/85">
              Contacto
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] font-mono text-white/35">
          <span>© {new Date().getFullYear()} Estia · Todos los derechos reservados.</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow shadow-[0_0_8px_#34f5a8] animate-pulse" />
            Sistemas operativos · v0.4
          </span>
        </div>
      </div>
    </footer>
  );
}
