// src/components/InventoryGrid.tsx
"use client";

import { useState } from 'react';
import VehicleCard from './VehicleCard';

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number | null;
  images: string[];
  isConcept: boolean;
}

export default function InventoryGrid({ initialVehicles }: { initialVehicles: Vehicle[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtramos la lista en tiempo real comparando el texto de búsqueda con la marca o el modelo
  const filteredVehicles = initialVehicles.filter(vehicle => 
    vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.make.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Barra de Búsqueda */}
      <div className="mb-12 relative max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input 
          type="text" 
          placeholder="Buscar por marca o modelo... Ej. Supermotard" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all shadow-xl"
        />
        {searchTerm && (
          <p className="absolute -bottom-6 left-2 text-xs text-zinc-500">
            Mostrando resultados para: <span className="text-rose-500 font-bold">"{searchTerm}"</span>
          </p>
        )}
      </div>

      {/* Grid de Vehículos */}
      {filteredVehicles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard 
              key={vehicle.id}
              id={vehicle.id}
              make={vehicle.make}
              model={vehicle.model}
              year={vehicle.year}
              price={vehicle.price !== null ? vehicle.price : undefined}
              imageUrl={vehicle.images[0]} 
              isConcept={vehicle.isConcept}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-zinc-800 border-dashed">
          <p className="text-zinc-400 text-lg mb-2">No encontramos ningún vehículo que coincida con tu búsqueda.</p>
          <button 
            onClick={() => setSearchTerm('')}
            className="text-rose-500 hover:text-rose-400 font-bold uppercase tracking-widest text-xs border-b border-rose-500 pb-1"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}