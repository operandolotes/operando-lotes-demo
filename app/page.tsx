import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white grid place-items-center px-5">
      <div className="max-w-xl w-full rounded-3xl border border-white/10 bg-slate-900 p-8">
        <div className="text-3xl font-black tracking-tight">Operando Lotes</div>
        <p className="mt-3 text-white/70">
          Curso de Opciones (Argentina).
          <br />
          Módulo 1 FREE · Curso completo $150.000 ARS
        </p>

        <div className="mt-6 flex gap-3">
          <Link
            href="/course"
            className="flex-1 text-center rounded-2xl bg-emerald-300 text-slate-950 px-4 py-3 text-sm font-extrabold"
          >
            Probar Demo →
          </Link>
        </div>
      </div>
    </div>
  );
}