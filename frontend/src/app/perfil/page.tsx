// src/app/perfil/page.tsx
"use client";

import { useState, useEffect, FormEvent } from 'react';

export default function ProfilePage() {
  const [userId, setUserId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); // El email será de solo lectura
  const [newPassword, setNewPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Al cargar la página, traemos los datos de la sesión
  useEffect(() => {
    const storedUser = localStorage.getItem('vitalia_user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserId(user.id);
      setName(user.name);
      setEmail(user.email);
    } else {
      // Si no hay sesión, lo enviamos al login
      window.location.href = '/login';
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const res = await fetch('http://localhost:4000/api/users/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, name, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Error al actualizar');

      // Actualizamos los datos en el navegador para que el Navbar muestre el nuevo nombre
      localStorage.setItem('vitalia_user', JSON.stringify(data.user));
      
      setMessage({ type: 'success', text: '¡Perfil actualizado correctamente!' });
      setNewPassword(''); // Limpiamos el campo de contraseña
      
      // Recargamos la página después de 1 segundo para refrescar el Navbar
      setTimeout(() => {
        window.location.reload();
      }, 1000);

    } catch (error: any) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-10 border-b border-zinc-800 pb-6">
        <h1 className="text-4xl font-black text-white uppercase tracking-tight mb-2">Mi Perfil</h1>
        <p className="text-zinc-400">Gestiona tu información personal y credenciales de acceso.</p>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        {message.text && (
          <div className={`px-4 py-3 rounded-lg mb-6 text-sm border ${
            message.type === 'success' ? 'bg-emerald-900/50 border-emerald-500 text-emerald-200' : 'bg-rose-900/50 border-rose-500 text-rose-200'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Correo (Solo lectura) */}
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              Correo Electrónico (No modificable)
            </label>
            <input 
              type="email" 
              value={email}
              disabled
              className="w-full bg-zinc-900/50 border border-zinc-800/50 rounded-lg px-4 py-3 text-zinc-500 cursor-not-allowed" 
            />
          </div>

          {/* Nombre modificable */}
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              Nombre Completo
            </label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all" 
            />
          </div>

          {/* Contraseña opcional */}
          <div className="pt-4 border-t border-zinc-800/50">
            <h3 className="text-lg font-bold text-white mb-4">Seguridad</h3>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">
              Nueva Contraseña (Opcional)
            </label>
            <input 
              type="password" 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Déjalo en blanco para mantener la actual"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all" 
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-zinc-800 text-white font-bold py-4 rounded-xl transition-all uppercase tracking-widest text-sm mt-6 shadow-lg shadow-rose-900/20"
          >
            {isLoading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      </div>
    </div>
  );
}