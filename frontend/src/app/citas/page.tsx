// src/app/citas/page.tsx
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch('http://localhost:4000/api/appointments');
        const data = await res.json();
        
        // En una app real, filtraríamos por el ID del usuario actual en el backend.
        // Por ahora, mostraremos todas para validar que la base de datos funciona.
        setAppointments(data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black text-white uppercase mb-8">Mis <span className="text-rose-500">Citas</span></h1>
      
      {isLoading ? (
        <p className="text-zinc-500">Cargando agenda...</p>
      ) : appointments.length === 0 ? (
        <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-center">
          <p className="text-zinc-400 mb-4">Aún no tienes pruebas de manejo agendadas.</p>
          <Link href="/inventario" className="text-rose-500 font-bold hover:underline">Explorar Inventario</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((app: any) => (
            <div key={app.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex justify-between items-center">
              <div>
                <p className="text-rose-500 text-xs font-bold uppercase tracking-widest mb-1">Prueba de Manejo</p>
                <h3 className="text-xl font-bold text-white">{app.vehicle.make} {app.vehicle.model}</h3>
                <p className="text-zinc-400">{new Date(app.date).toLocaleString('es-CO', { dateStyle: 'long', timeStyle: 'short' })}</p>
              </div>
              <div className="text-right">
                <span className="bg-emerald-900/30 text-emerald-400 text-xs px-3 py-1 rounded-full border border-emerald-500/30 uppercase font-bold">Confirmada</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}