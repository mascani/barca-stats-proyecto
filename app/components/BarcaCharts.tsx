'use client';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Registramos los componentes necesarios de Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarcaChart({ players }: { players: any[] }) {
  // 1. Procesamos los datos para contar posiciones
  const stats = players.reduce((acc: any, p: any) => {
    const pos = p.strPosition || 'Otros';
    acc[pos] = (acc[pos] || 0) + 1;
    return acc;
  }, {});

  // 2. Configuramos los datos del gráfico con colores del Barça
  const data = {
    labels: Object.keys(stats),
    datasets: [
      {
        label: 'Cantidad de Jugadores',
        data: Object.values(stats),
        backgroundColor: 'rgba(165, 0, 68, 0.8)', // Granate
        borderColor: 'rgba(0, 77, 152, 1)',      // Azul
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'ANÁLISIS DE PLANTILLA POR POSICIÓN',
        color: '#004d98',
        font: { size: 18, weight: 'bold' as const }
      },
    },
  };

  return (
    <div className="bg-slate-50 p-6 rounded-3xl shadow-inner mb-10 border border-blue-100">
      <Bar data={data} options={options} />
    </div>
  );
}