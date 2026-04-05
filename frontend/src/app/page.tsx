// src/app/page.tsx
import Link from 'next/link';
import VehicleCard from '@/components/VehicleCard';

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number | null;
  images: string[];
  isConcept: boolean;
}

// Traemos los vehículos, pero filtramos para mostrar solo algunos en la portada
async function getFeaturedVehicles(): Promise<Vehicle[]> {
  try {
    const res = await fetch('http://localhost:4000/api/vehicles', { cache: 'no-store' });
    if (!res.ok) throw new Error('Error de conexión');
    
    const allVehicles: Vehicle[] = await res.json();
    
    // Filtramos para quitar los conceptos y mostramos solo los primeros 3 (los más recientes)
    return allVehicles.filter(v => !v.isConcept).slice(0, 3);
  } catch (error) {
    console.error(error);
    return []; // Si hay error, devolvemos un arreglo vacío para no romper la página
  }
}

export default async function HomePage() {
  const featuredVehicles = await getFeaturedVehicles();

  return (
    <div className="bg-black min-h-screen">
      
      {/* SECCIÓN HERO (PORTADA PRINCIPAL) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Imagen de fondo oscura e imponente */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=2000" 
            alt="Vitalia Hero" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
          <h2 className="text-rose-500 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4">
            El futuro de la conducción
          </h2>
          <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-6">
            Vitalia
          </h1>
          <p className="text-zinc-300 text-lg md:text-2xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">
            Ingeniería de precisión, diseño vanguardista y potencia sin compromisos. Descubre nuestra nueva línea de vehículos.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/inventario" 
              className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white font-bold px-8 py-4 rounded-xl transition-all uppercase tracking-widest text-sm shadow-lg shadow-rose-900/30"
            >
              Explorar Catálogo
            </Link>
            <Link 
              href="/conceptos" 
              className="w-full sm:w-auto bg-transparent border-2 border-zinc-700 hover:border-white text-white font-bold px-8 py-4 rounded-xl transition-all uppercase tracking-widest text-sm"
            >
              Ver Conceptos
            </Link>
          </div>
        </div>
      </section>

      {/* SECCIÓN DE MODELOS DESTACADOS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 border-b border-zinc-800 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
              Modelos <span className="text-rose-500">Destacados</span>
            </h2>
            <p className="text-zinc-400 mt-2">Disponibles para entrega inmediata o prueba de manejo.</p>
          </div>
          <Link href="/inventario" className="hidden sm:block text-zinc-400 hover:text-white uppercase tracking-widest text-xs font-bold transition-colors">
            Ver Todos →
          </Link>
        </div>

        {featuredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.map((vehicle) => (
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
          <div className="text-center py-12 bg-zinc-900/30 rounded-2xl border border-zinc-800 border-dashed">
            <p className="text-zinc-500">No hay vehículos de producción destacados en este momento.</p>
          </div>
        )}
        
        {/* Botón visible solo en móviles */}
        <div className="mt-8 text-center sm:hidden">
          <Link href="/inventario" className="inline-block border-b border-rose-500 text-rose-500 hover:text-rose-400 uppercase tracking-widest text-xs font-bold pb-1 transition-colors">
            Ver Todo El Inventario
          </Link>
        </div>
      </section>

    </div>
  );
} 