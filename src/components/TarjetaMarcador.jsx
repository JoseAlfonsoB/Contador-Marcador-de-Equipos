import React from 'react';
import BotonControl from './BotonControl';

export default function TarjetaMarcador({
    nombre,
    setNombre,
    puntos,
    onIncrementar,
    onDecrementar
}) {
    return (
        <div className="bg-[#2a3154] rounded-2xl p-6 shadow-2xl border border-[#f9c784]/20 flex flex-col items-center">
            <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="bg-transparent text-center text-2xl font-bold border-b border-transparent hover:border-[#ffffff]/40 focus:border-[#f9c784] focus:outline-none mb-4 w-full transition-colors text-[#ffffff]"
            />

            <span className="text-7xl font-black my-6 text-[#f9c784] select-none">
                {puntos}
            </span>

            <div className="flex gap-4 w-full">
                <BotonControl onClick={onDecrementar} variante="secundario">
                    -1
                </BotonControl>

                <BotonControl onClick={onIncrementar} variante="principal">
                    +1
                </BotonControl>
            </div>
        </div>
    );
}