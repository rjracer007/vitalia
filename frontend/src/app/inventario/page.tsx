// src/app/inventario/page.tsx
import InventoryGrid from '@/components/InventoryGrid';

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number | null;
  images: string[];
  isConcept: boolean;
}

// Función de Servidor para traer los datos reales
async function getVehicles(): Promise<Vehicle[]> {
  const res = await fetch('http://localhost:4000/api/vehicles', { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error('Error al cargar el inventario');
  }
  
  return res.json();
}

// El componente de página se mantiene súper limpio y optimizado para SEO
export default async function InventarioPage() {
  const vehicles = await getVehicles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">
          Inventario <span className="text-rose-500">Disponible</span>
        </h1>
        <p className="text-zinc-400 text-lg">
          Explora nuestra selección de ingeniería de alto nivel.
        </p>
      </div>

      {/* Aquí inyectamos nuestro componente de cliente, pasándole los datos del servidor */}
      <InventoryGrid initialVehicles={vehicles} />
      
    </div>
  );
}