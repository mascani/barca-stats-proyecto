import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-base-100">
        
        {/* CABECERA Y SISTEMA DE NAVEGACIÓN (Punto 1.1) */}
        <header className="navbar bg-[#004d98] text-white shadow-lg px-4">
          <div className="flex-1">
            <span className="text-xl font-bold tracking-widest">FC BARCELONA STATS 🔵🔴</span>
          </div>
          <nav className="flex-none">
            <ul className="menu menu-horizontal px-1 font-semibold">
              <li><a href="/">Inicio</a></li>
              <li><a href="/plantilla">Plantilla</a></li>
            </ul>
          </nav>
        </header>

        {/* CONTENIDO PRINCIPAL (Aquí se verán tus páginas) */}
        <main className="flex-grow p-8">
          {children}
        </main>

        {/* PIE DE PÁGINA (Punto 1.1) */}
        <footer className="footer footer-center p-6 bg-[#a50044] text-white border-t-4 border-[#edbb00]">
          <aside>
            <p className="font-bold text-lg">Masia Dashboard - Proyecto DWEC</p>
            <p>Curso 2025-2026 - IES Galileo</p>
          </aside>
        </footer>

      </body>
    </html>
  );
}