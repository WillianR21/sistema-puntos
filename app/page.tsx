"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Cliente {
  dni: string;
  nombre_completo: string;
  puntos_acumulados: number;
}

export default function Home() {
  const [ranking, setRanking] = useState<Cliente[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerTop10 = async () => {
      const { data, error } = await supabase
        .from("clientes")
        .select("dni, nombre_completo, puntos_acumulados")
        .order("puntos_acumulados", { ascending: false })
        .order("creado_en", { ascending: true })
        .limit(10);

      if (!error && data) {
        setRanking(data);
      }
      setCargando(false);
    };

    obtenerTop10();
  }, []);

  return (
    <main
      className="min-h-screen text-white flex flex-col items-center justify-center py-8 px-3 sm:px-4 bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('/Foto_Grifo.jpeg')" }}
    >
      {/* Capa oscura translúcida para que la tabla resalte sobre la foto */}
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px]" />

      {/* Tarjeta principal con el Ranking */}
      <div className="relative z-10 w-full max-w-2xl bg-slate-900/90 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Cabecera estilo Repsol */}
        <div className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 p-6 text-center">
          <span className="inline-block bg-black/30 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
            Sorteo Finalizado
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow">
            ¡SE CERRÓ EL SORTEO!
          </h1>
          <p className="text-xs sm:text-sm text-white/90 font-medium mt-1">
            Grifo San Bartolomé
          </p>
        </div>

        {/* Mensaje principal de aviso */}
        <div className="p-6 text-center border-b border-slate-800 bg-slate-900/60">
          <p className="text-lg sm:text-xl font-semibold text-orange-400 mb-2">
            🏆 Acércate a nuestra estación a reclamar tu premio
          </p>
          <p className="text-sm text-slate-300">
            El registro de códigos ha finalizado. Si figuras en la tabla oficial de
            ganadores, presenta tu <strong>DNI físico</strong> en caja para validar tu
            premio.
          </p>
        </div>

        {/* Tabla del Top 10 Ranking */}
        <div className="p-4 sm:p-6">
          <h2 className="text-center text-lg font-bold text-white mb-4 flex items-center justify-center gap-2">
            <span>🏅</span> TABLA OFICIAL - TOP 10 GANADORES
          </h2>

          {cargando ? (
            <p className="text-center text-slate-400 py-6">
              Cargando resultados oficiales...
            </p>
          ) : ranking.length === 0 ? (
            <p className="text-center text-slate-400 py-6">
              No hay participantes registrados.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-700/80">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800/95 text-xs uppercase text-slate-300 border-b border-slate-700">
                    <th className="py-3 px-2 sm:px-3 text-center">Puesto</th>
                    <th className="py-3 px-2 sm:px-3">Participante</th>
                    <th className="py-3 px-2 sm:px-3 text-center">DNI</th>
                    <th className="py-3 px-2 sm:px-3 text-right">Puntos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-xs sm:text-sm bg-slate-900/70">
                  {ranking.map((cliente, index) => {
                    const esTop3 = index < 3;
                    const medalla =
                      index === 0
                        ? "🥇"
                        : index === 1
                        ? "🥈"
                        : index === 2
                        ? "🥉"
                        : `#${index + 1}`;

                    return (
                      <tr
                        key={cliente.dni + index}
                        className={
                          index === 0
                            ? "bg-amber-500/20 font-semibold"
                            : esTop3
                            ? "bg-slate-800/50"
                            : "hover:bg-slate-800/40"
                        }
                      >
                        <td className="py-3 px-2 sm:px-3 text-center font-bold text-sm sm:text-base whitespace-nowrap">
                          {medalla}
                        </td>
                        <td className="py-3 px-2 sm:px-3 uppercase break-words leading-snug">
                          {cliente.nombre_completo}
                        </td>
                        <td className="py-3 px-2 sm:px-3 text-center text-slate-200 font-mono whitespace-nowrap">
                          {cliente.dni}
                        </td>
                        <td className="py-3 px-2 sm:px-3 text-right font-extrabold text-orange-400 whitespace-nowrap">
                          {cliente.puntos_acumulados} pts
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}