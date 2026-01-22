'use client';
import { useState } from 'react';
import { useBarcaPlayers } from '../hooks/useBarca';
import BarcaChart from '../components/BarcaCharts';

export default function PlantillaPage() {
  const { players, loading } = useBarcaPlayers();
  const [filtro, setFiltro] = useState('');

  const filtrados = players.filter((p: any) => 
    p.strPlayer.toLowerCase().includes(filtro.toLowerCase())
  );

  if (loading) return (
    <div className="flex justify-center p-20">
      <span className="loading loading-spinner loading-lg text-blue-900"></span>
    </div>
  );

  return (
    <div>
      {/* Buscador */}
      <div className="mb-8 flex justify-center">
        <input 
          type="text" 
          placeholder="Busca un jugador..." 
          className="input input-bordered input-primary w-full max-w-xs shadow-md"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>

      {/* GRÁFICO (Punto 1.6) */}
      <BarcaChart players={players} />

      {/* LISTADO DE JUGADORES (Punto 1.5) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {filtrados.map((p: any) => (
          <div key={p.idPlayer} className="card bg-white shadow-xl hover:shadow-2xl transition-all border-l-8 border-[#004d98] border-r-8 border-[#a50044]">
            <figure className="h-64 overflow-hidden">
              <img 
                src={p.strThumb || 'https://www.thesportsdb.com/images/media/player/thumb/placeholder.jpg'} 
                alt={p.strPlayer} 
                className="w-full h-full object-cover object-top" 
              />
            </figure>
            <div className="card-body p-5 items-center text-center">
              <h2 className="card-title text-[#004d98] font-bold">{p.strPlayer}</h2>
              <div className="badge badge-outline border-[#a50044] text-[#a50044]">
                {p.strPosition}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}