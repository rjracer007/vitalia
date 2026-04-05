// src/components/TestDriveModal.tsx
"use client";

import { useState, FormEvent } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleModel: string;
  vehicleId: string; // <-- Nueva prop para saber qué auto agendar
}

export default function TestDriveModal({ isOpen, onClose, vehicleModel, vehicleId }: ModalProps) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // 1. Recuperamos el usuario de la sesión
      const userData = localStorage.getItem('vitalia_user');
      if (!userData) {
        alert("Debes iniciar sesión para agendar una prueba.");
        return;
      }
      const user = JSON.parse(userData);

      // 2. Combinamos fecha y hora
      const appointmentDate = `${date}T${time}:00`;

      // 3. Enviamos la petición al Backend
      const res = await fetch('http://localhost:4000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          vehicleId: vehicleId,
          date: appointmentDate
        }),
      });

      if (!res.ok) throw new Error('Error al agendar la cita');

      alert(`¡Cita confirmada, Tiven! Hemos registrado tu prueba para el ${vehicleModel}.`);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Hubo un problema al procesar tu cita.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-md p-8 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white text-2xl">&times;</button>
        
        <h3 className="text-2xl font-black text-white mb-2 uppercase">Agendar Prueba</h3>
        <p className="text-zinc-400 mb-6 text-sm">
          Reserva tu experiencia con el <span className="text-rose-500 font-bold">{vehicleModel}</span>.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Fecha</label>
              <input 
                type="date" 
                required 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-rose-500 outline-none"
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Hora</label>
              <input 
                type="time" 
                required 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-rose-500 outline-none"
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-zinc-800 text-white font-bold py-4 rounded-xl transition-all uppercase tracking-widest text-sm mt-4 shadow-lg shadow-rose-900/20"
          >
            {isLoading ? 'Procesando...' : 'Confirmar Cita Real'}
          </button>
        </form>
      </div>
    </div>
  );
}