// src/app/conceptos/page.tsx
import Link from 'next/link';

// 1. Definimos la estructura de datos que esperamos
interface Vehicle {
  id: string;
  make: string;
  model: string;
  description: string;
  images: string[];
  isConcept: boolean;
}

// 2. Función asíncrona para traer y filtrar los datos
async function getConceptVehicles(): Promise<Vehicle[]> {
  const res = await fetch('http://localhost:4000/api/vehicles', { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error('Error al cargar la galería de conceptos');
  }
  
  const allVehicles: Vehicle[] = await res.json();
  
  // Filtramos para obtener solo los que tienen la bandera 'isConcept' en true
  return allVehicles.filter(vehicle => vehicle.isConcept);
}

// 3. El componente asíncrono
export default async function ConceptGalleryPage() {
  const conceptVehicles = await getConceptVehicles();

  return (
    <div className="bg-black min-h-screen">
      
      {/* Cabecera inmersiva */}
      <div className="py-20 text-center px-4 max-w-3xl mx-auto">
        <h1 className="text-sm tracking-[0.3em] text-rose-500 uppercase font-bold mb-4">
          Innovación Sin Límites
        </h1>
        <h2 className="text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
          Concept Gallery
        </h2>
        <p className="text-zinc-400 text-lg md:text-xl">
          Donde la ingeniería se encuentra con la imaginación. Explora los prototipos y visiones que darán forma a la próxima generación de vehículos Vitalia.
        </p>
      </div>

      {/* Lista de Conceptos - Diseño Alterno (Zig-Zag) */}
      <div className="flex flex-col">
        {conceptVehicles.map((concept, index) => (
          <div 
            key={concept.id} 
            className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center min-h-[70vh] border-t border-zinc-900`}
          >
            {/* Mitad de la Imagen */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-[70vh] relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              {/* Usamos images[0] que viene de PostgreSQL */}
              <img 
                src={concept.images[0]} 
                alt={concept.model}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </div>

            {/* Mitad del Texto */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-12 lg:p-24 bg-zinc-950">
              <div className="max-w-md">
                <h3 className="text-zinc-500 text-sm tracking-[0.2em] uppercase mb-2">
                  Project / {concept.id.substring(0, 8)} {/* Acortamos el UUID para que luzca estético */}
                </h3>
                <h4 className="text-4xl font-extrabold text-white mb-6">
                  {concept.model}
                </h4>
                {/* Mapeamos la propiedad description en lugar del vision antiguo */}
                <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                  {concept.description}
                </p>
                <Link 
                  href={`/vehiculos/${concept.id}`}
                  className="inline-block border-b-2 border-rose-600 text-white pb-1 hover:text-rose-500 hover:border-white transition-colors uppercase tracking-widest text-sm font-bold"
                >
                  Descubrir Especificaciones
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}