// src/app/admin/page.tsx
"use client";

import { useState, useEffect, FormEvent } from 'react';

export default function AdminDashboard() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados del formulario
  const [make, setMake] = useState('Vitalia');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [price, setPrice] = useState('');
  const [isConcept, setIsConcept] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');

  // Verificación de seguridad y carga de datos iniciales
  useEffect(() => {
    const userStr = localStorage.getItem('vitalia_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      // Validamos si es Admin
      if (user.role === 'ADMIN') {
        setIsAdmin(true);
        fetchVehicles();
      } else {
        window.location.href = '/'; // Expulsamos a los que no son admin
      }
    } else {
      window.location.href = '/login';
    }
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/vehicles');
      const data = await res.json();
      setVehicles(data);
    } catch (error) {
      console.error("Error cargando vehículos", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateVehicle = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:4000/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          make,
          model,
          year: Number(year),
          price: isConcept ? null : Number(price), // Si es concepto, precio null
          isConcept,
          description,
          images: [imageUrl], // Lo enviamos como arreglo porque así lo pide la base de datos
          status: 'AVAILABLE'
        })
      });

      if (!res.ok) throw new Error('Error al crear el vehículo');

      alert('¡Vehículo agregado al inventario exitosamente!');
      
      // Limpiar formulario
      setModel(''); setPrice(''); setImageUrl(''); setDescription(''); setIsConcept(false);
      
      // Recargar la lista
      fetchVehicles();
    } catch (error) {
      alert('Hubo un error al guardar el vehículo');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este vehículo permanentemente?')) return;

    try {
      const res = await fetch(`http://localhost:4000/api/vehicles/${id}`, {
        method: 'DELETE'
      });

      if (!res.ok) throw new Error('Error al eliminar');
      
      alert('Vehículo eliminado');
      fetchVehicles(); // Refrescamos la tabla
    } catch (error) {
      alert('Error al intentar eliminar');
    }
  };

  if (!isAdmin) return null; // Evita destellos en la UI mientras expulsa al usuario

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-white uppercase tracking-tight mb-2">Panel de <span className="text-rose-500">Control</span></h1>
        <p className="text-zinc-400">Acceso exclusivo para administradores de Vitalia.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUMNA IZQUIERDA: FORMULARIO DE CREACIÓN */}
        <div className="lg:col-span-1 bg-zinc-950 border border-zinc-800 p-6 rounded-2xl shadow-xl h-fit">
          <h2 className="text-xl font-bold text-white mb-6 uppercase border-b border-zinc-800 pb-2">Agregar Vehículo</h2>
          
          <form onSubmit={handleCreateVehicle} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Marca</label>
              <input type="text" value={make} onChange={(e)=>setMake(e.target.value)} required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white outline-none focus:border-rose-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Modelo</label>
              <input type="text" value={model} onChange={(e)=>setModel(e.target.value)} placeholder="Ej. Z-Fighter" required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white outline-none focus:border-rose-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Año</label>
                <input type="number" value={year} onChange={(e)=>setYear(Number(e.target.value))} required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white outline-none focus:border-rose-500" />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Precio (USD)</label>
                <input type="number" value={price} onChange={(e)=>setPrice(e.target.value)} disabled={isConcept} placeholder={isConcept ? "N/A" : "Ej. 50000"} required={!isConcept} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white outline-none focus:border-rose-500 disabled:opacity-50" />
              </div>
            </div>
            
            <div className="flex items-center space-x-2 py-2">
              <input type="checkbox" id="isConcept" checked={isConcept} onChange={(e)=>setIsConcept(e.target.checked)} className="w-4 h-4 accent-rose-500" />
              <label htmlFor="isConcept" className="text-sm text-zinc-300 font-medium cursor-pointer">Es un Concepto Exclusivo (Oculta el precio)</label>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">URL de la Imagen</label>
              <input type="url" value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} placeholder="https://..." required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white outline-none focus:border-rose-500 text-sm" />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Descripción</label>
              <textarea value={description} onChange={(e)=>setDescription(e.target.value)} rows={3} required className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white outline-none focus:border-rose-500 resize-none text-sm"></textarea>
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl uppercase tracking-widest text-xs transition-colors mt-4">
              {isLoading ? 'Guardando...' : 'Publicar Vehículo'}
            </button>
          </form>
        </div>

        {/* COLUMNA DERECHA: LISTA DE VEHÍCULOS */}
        <div className="lg:col-span-2">
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-900/50 border-b border-zinc-800 text-xs uppercase tracking-wider text-zinc-500">
                    <th className="p-4 font-bold">Vehículo</th>
                    <th className="p-4 font-bold">Tipo</th>
                    <th className="p-4 font-bold">Precio</th>
                    <th className="p-4 font-bold text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {isLoading && vehicles.length === 0 ? (
                    <tr><td colSpan={4} className="p-8 text-center text-zinc-500">Cargando inventario...</td></tr>
                  ) : vehicles.map((v) => (
                    <tr key={v.id} className="hover:bg-zinc-900/20 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <img src={v.images[0]} alt={v.model} className="w-12 h-12 rounded object-cover border border-zinc-800" />
                          <div>
                            <p className="text-white font-bold">{v.make} {v.model}</p>
                            <p className="text-xs text-zinc-500">{v.year}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        {v.isConcept ? (
                          <span className="bg-rose-900/30 text-rose-500 text-xs px-2 py-1 rounded border border-rose-500/30 font-bold">Concepto</span>
                        ) : (
                          <span className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded border border-zinc-700">Producción</span>
                        )}
                      </td>
                      <td className="p-4 text-white font-medium">
                        {v.price ? `$${v.price.toLocaleString()}` : '-'}
                      </td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleDelete(v.id)} className="text-zinc-500 hover:text-rose-500 transition-colors text-sm font-bold uppercase tracking-wider">
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}