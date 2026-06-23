import React from 'react';

export default function BotonControl({ children, onClick, variante = 'secundario' }) {
    const estilosBase = "flex-1 text-xl font-bold py-3 rounded-xl transition-all active:scale-95 text-center";
    const estilosVariante = {
        principal: "bg-[#f9c784] hover:bg-[#f9c784]/90 text-[#4e598c] shadow-md",
        secundario: "bg-[#4e598c] hover:bg-[#4e598c]/80 text-[#ffffff] border border-[#ffffff]/10"
    };

    return (
        <button
            onClick={onClick}
            className={`${estilosBase} ${estilosVariante[variante]}`}
        >
            {children}
        </button>
    );
}