// src/components/VehicleCard.tsx
import Link from 'next/link';

// Definimos la estructura de los datos que recibirá la tarjeta
interface VehicleProps {
  id: string;
  make: string;
  model: string;
  year: number;
  price?: number;
  imageUrl: string;
  isConcept?: boolean;
}

export default function VehicleCard({ id, make, model, year, price, imageUrl, isConcept }: VehicleProps) {
  return (
    <Link href={`/vehiculos/${id}`} className="group block">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-rose-500/50 transition-all duration-300 shadow-lg hover:shadow-rose-900/20">
        
        {/* Contenedor de la Imagen */}
        <div className="relative aspect-[16/9] overflow-hidden bg-zinc-800">
          {/* Usamos una etiqueta img estándar para el prototipo. En producción usaremos next/image */}
          <img 
            src={imageUrl} 
            alt={`${make} ${model}`} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badge (Insignia) dinámica */}
          {isConcept && (
            <div className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
              Concepto
            </div>
          )}
        </div>

        {/* Información del Vehículo */}
        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-zinc-400 text-sm font-medium">{make}</p>
              <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition-colors">
                {model}
              </h3>
            </div>
            <span className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded-md border border-zinc-700">
              {year}
            </span>
          </div>

          {/* Lógica del precio: Mostramos el precio si existe, si no, un texto alternativo */}
          <div className="mt-4 pt-4 border-t border-zinc-800/50 flex justify-between items-center">
            {price ? (
              <p className="text-2xl font-extrabold text-white">
                ${price.toLocaleString()}
              </p>
            ) : (
              <p className="text-rose-500 font-medium italic">
                Prototipo en desarrollo
              </p>
            )}
            <span className="text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">
              Ver detalles →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}