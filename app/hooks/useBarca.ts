import { useState, useEffect } from 'react';

export function useBarcaPlayers() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Usamos el ID exacto 133739 que hemos verificado
    fetch('https://www.thesportsdb.com/api/v1/json/3/lookup_all_players.php?id=133739')
      .then((res) => res.json())
      .then((data) => {
        // En este endpoint, los datos vienen en "player"
        setPlayers(data.player || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  return { players, loading };
}