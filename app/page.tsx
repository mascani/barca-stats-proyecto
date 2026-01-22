import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      {/* Banner de Bienvenida (Punto 1.3) */}
      <div className="max-w-2xl p-10 rounded-3xl bg-gradient-to-br from-[#004d98] to-[#a50044] text-white shadow-2xl border-4 border-[#edbb00] mb-8">
        <h1 className="text-6xl font-black mb-6 tracking-tighter italic">
          BARÇA STATS 🔵🔴
        </h1>
        <p className="text-xl mb-10 font-light opacity-95">
          Bienvenido al panel estadístico oficial. Explora la plantilla actual, 
          datos de rendimiento y el análisis táctico de la Masía.
        </p>
        
        <Link href="/plantilla" className="btn btn-lg bg-[#edbb00] hover:bg-yellow-500 text-blue-900 border-none font-bold px-12 rounded-full transition-all hover:scale-110">
          Entrar a la Plantilla
        </Link>
      </div>

      <p className="text-slate-400 text-sm italic">
        Proyecto desarrollado para la asignatura de DWEC - IES Galileo
      </p>
    </div>
  );
}