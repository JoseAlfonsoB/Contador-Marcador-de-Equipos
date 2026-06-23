import React, { useState } from 'react';

export default function App() {
  // Estados para almacenar los puntajes de ambos jugadores
  const [puntosA, setPuntosA] = useState(0);
  const [puntosB, setPuntosB] = useState(0);

  // Estados opcionales para personalizar los nombres
  const [nombreA, setNombreA] = useState('Equipo A');
  const [nombreB, setNombreB] = useState('Equipo B');

  // Función para reiniciar todo el marcador
  const reiniciarMarcador = () => {
    setPuntosA(0);
    setPuntosB(0);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      {/* Encabezado */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Marcador Virtual
        </h1>
        <p className="text-slate-400 mt-2">Lleva el control de tus partidas en tiempo real</p>
      </header>

      {/* Contenedor de los Marcadores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mb-10">

        {/* Tarjeta Jugador/Equipo A */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col items-center">
          <input
            type="text"
            value={nombreA}
            onChange={(e) => setNombreA(e.target.value)}
            className="bg-transparent text-center text-2xl font-bold border-b border-transparent hover:border-slate-500 focus:border-cyan-500 focus:outline-none mb-4 w-full transition-colors"
          />
          <span className="text-7xl font-black my-6 text-cyan-400 select-none">
            {puntosA}
          </span>
          <div className="flex gap-4 w-full">
            <button
              onClick={() => setPuntosA(puntosA > 0 ? puntosA - 1 : 0)}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-xl font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              -1
            </button>
            <button
              onClick={() => setPuntosA(puntosA + 1)}
              className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-xl font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              +1
            </button>
          </div>
        </div>

        {/* Tarjeta Jugador/Equipo B */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col items-center">
          <input
            type="text"
            value={nombreB}
            onChange={(e) => setNombreB(e.target.value)}
            className="bg-transparent text-center text-2xl font-bold border-b border-transparent hover:border-slate-500 focus:border-purple-500 focus:outline-none mb-4 w-full transition-colors"
          />
          <span className="text-7xl font-black my-6 text-purple-400 select-none">
            {puntosB}
          </span>
          <div className="flex gap-4 w-full">
            <button
              onClick={() => setPuntosB(puntosB > 0 ? puntosB - 1 : 0)}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-xl font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              -1
            </button>
            <button
              onClick={() => setPuntosB(puntosB + 1)}
              className="flex-1 bg-purple-600 hover:bg-purple-500 text-xl font-bold py-3 rounded-xl transition-all active:scale-95"
            >
              +1
            </button>
          </div>
        </div>

      </div>

      {/* Botón de Reinicio Global */}
      <button
        onClick={reiniciarMarcador}
        className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg shadow-rose-900/40 transition-all active:scale-95"
      >
        Reiniciar Partida
      </button>
    </div>
  );
}