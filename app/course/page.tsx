"use client";

import { useState } from "react";

export default function CoursePage() {
  const [isPaid, setIsPaid] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="p-6 flex justify-between items-center border-b border-white/10">
        <div>
          <div className="text-lg font-bold">Curso Opciones</div>
          <div className="text-sm text-white/60">
            Estado: {isPaid ? "FULL" : "FREE"}
          </div>
        </div>

        <button
          onClick={() => setIsPaid(!isPaid)}
          className="rounded-xl bg-emerald-300 text-slate-950 px-4 py-2 text-sm font-bold"
        >
          Toggle Demo ({isPaid ? "FULL" : "FREE"})
        </button>
      </div>

      <div className="p-6">
        <div className="text-xl font-bold mb-4">
          Clase 1.1 — Bienvenida
        </div>

        <div className="aspect-video bg-black">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/6ifgNE128wg"
            allowFullScreen
          />
        </div>

        {!isPaid && (
          <div className="mt-6 p-5 bg-emerald-300/10 border border-emerald-300/30 rounded-xl">
            <div className="font-bold mb-2">Modo FREE</div>
            <p className="text-sm text-white/70">
              Los módulos 2–4 están bloqueados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}