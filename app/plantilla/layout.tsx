export default function PlantillaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* MENU LATERAL SECUNDARIO (Esto es lo que pide el punto 1.2) */}
          <aside className="w-full md:w-64 bg-slate-100 p-5 rounded-2xl shadow-md border border-blue-200 h-fit">
              <h3 className="font-extrabold text-[#004d98] mb-4 uppercase tracking-wider border-b-2 border-[#a50044] pb-2">
                  Secciones
              </h3>
              <ul className="menu menu-vertical p-0 gap-2">
                  <li>
                      {/* Eliminamos el subrayado y damos estilo de botón activo */}
                      <span className="bg-[#004d98] text-white font-bold rounded-lg px-4 py-2 cursor-default no-underline">
                          Primer Equipo
                      </span>
                  </li>
              </ul>
          </aside>

      {/* CONTENIDO DE LA PÁGINA (Donde irán los jugadores) */}
      <section className="flex-1 bg-base-200 p-6 rounded-xl shadow-inner min-h-[500px]">
        {children}
      </section>
    </div>
  );
}