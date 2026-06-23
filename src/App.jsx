import React, { useState } from 'react';
import TarjetaMarcador from './components/TarjetaMarcador';

export default function App() {
  // Estado para los puntajes
  const [puntosA, setPuntosA] = useState(0);
  const [puntosB, setPuntosB] = useState(0);

  // Estado para los nombres
  const [nombreA, setNombreA] = useState('Equipo A');
  const [nombreB, setNombreB] = useState('Equipo B');

  // Función para reiniciar ambos marcadores
  const reiniciarMarcador = () => {
    setPuntosA(0);
    setPuntosB(0);
  };

  return (
    <div className="min-h-screen bg-[#4e598c] text-[#ffffff] flex flex-col items-center justify-center p-4">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#f9c784]">
          Marcador Virtual
        </h1>
        <p className="text-[#ffffff]/80 mt-2">Lleva el control de tus partidas en tiempo real</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mb-10">

        {/* Instancia para el Equipo A */}
        <TarjetaMarcador
          nombre={nombreA}
          setNombre={setNombreA}
          puntos={puntosA}
          onIncrementar={() => setPuntosA(puntosA + 1)}
          onDecrementar={() => setPuntosA(puntosA > 0 ? puntosA - 1 : 0)}
        />

        {/* Instancia para el Equipo B */}
        <TarjetaMarcador
          nombre={nombreB}
          setNombre={setNombreB}
          puntos={puntosB}
          onIncrementar={() => setPuntosB(puntosB + 1)}
          onDecrementar={() => setPuntosB(puntosB > 0 ? puntosB - 1 : 0)}
        />
      </div>

      {/* Botón de Reinicio Global */}
      <button
        onClick={reiniciarMarcador}
        className="bg-transparent hover:bg-[#ffffff]/10 text-[#ffffff] hover:text-[#f9c784] font-semibold px-8 py-3 rounded-xl border border-[#ffffff]/30 transition-all active:scale-95"
      >
        Reiniciar Partida
      </button>
    </div>
  );
}