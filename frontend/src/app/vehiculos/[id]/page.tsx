// src/app/vehiculos/[id]/page.tsx
"use client";

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import TestDriveModal from '@/components/TestDriveModal';

export default function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  
  const [vehicle, setVehicle] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  
  // Estado para capturar la respuesta de Stripe desde la URL
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'canceled' | null>(null);

  useEffect(() => {
    // Verificamos si en la URL viene el resultado del pago (?success=true o ?canceled=true)
    const query = new URLSearchParams(window.location.search);
    if (query.get('success')) setPaymentStatus('success');
    if (query.get('canceled')) setPaymentStatus('canceled');

    const fetchVehicle = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/vehicles/${resolvedParams.id}`);
        if (!res.ok) throw new Error('Vehículo no encontrado');
        
        const data = await res.json();
        setVehicle(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicle();
  }, [resolvedParams.id]);

  // Función que se ejecuta al darle clic a "Apartar Vehículo"
  const handleReserve = async () => {
    // 1. Verificamos que el usuario haya iniciado sesión
    const userData = localStorage.getItem('vitalia_user');
    if (!userData) {
      alert("Debes iniciar sesión para apartar un vehículo de la colección Vitalia.");
      window.location.href = '/login';
      return;
    }

    setIsProcessingPayment(true);

    try {
      // 2. Pedimos al backend el enlace de pago de Stripe
      const res = await fetch('http://localhost:4000/api/checkout/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleId: vehicle.id,
          vehicleModel: vehicle.model,
          vehicleMake: vehicle.make,
          imageUrl: vehicle.images[0]
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      // 3. Redirigimos al cliente a la página segura de pago de Stripe
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error al iniciar el pago:', error);
      alert('Hubo un problema al procesar la pasarela de pagos.');
      setIsProcessingPayment(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-2xl font-bold text-zinc-500 animate-pulse uppercase tracking-widest">
          Cargando especificaciones...
        </p>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Vehículo no encontrado</h2>
        <Link href="/inventario" className="text-rose-500 hover:text-rose-400 font-bold border-b border-rose-500 pb-1">
          Regresar al catálogo
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/inventario" className="inline-flex items-center text-zinc-400 hover:text-rose-500 mb-8 transition-colors">
          <span className="mr-2">←</span> Volver al inventario
        </Link>

        {/* Notificaciones de Stripe */}
        {paymentStatus === 'success' && (
          <div className="mb-8 bg-emerald-900/40 border border-emerald-500 p-6 rounded-xl text-center shadow-lg shadow-emerald-900/20">
            <h3 className="text-xl font-bold text-emerald-400 mb-2 uppercase tracking-widest">¡Reserva Confirmada!</h3>
            <p className="text-emerald-200">Tu pago de $500 USD ha sido procesado con éxito. Un ejecutivo de Vitalia se contactará contigo en breve para continuar con el proceso de compra.</p>
          </div>
        )}
        {paymentStatus === 'canceled' && (
          <div className="mb-8 bg-zinc-900/60 border border-zinc-700 p-6 rounded-xl text-center">
            <h3 className="text-lg font-bold text-zinc-300 mb-1">Proceso Incompleto</h3>
            <p className="text-zinc-500 text-sm">Has cancelado la operación. Tu vehículo no ha sido apartado y no se han realizado cargos a tu tarjeta.</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
              <img src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} className="w-full h-full object-cover" />
              {vehicle.isConcept && (
                <div className="absolute top-4 left-4 bg-rose-600 text-white text-sm font-bold px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">Concepto Exclusivo</div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <h2 className="text-xl text-zinc-400 font-semibold tracking-wider uppercase mb-1">{vehicle.make}</h2>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">{vehicle.model}</h1>
              {vehicle.price ? (
                <p className="text-4xl font-black text-white">${vehicle.price.toLocaleString()} <span className="text-lg text-zinc-500 font-normal">USD</span></p>
              ) : (
                <p className="text-2xl font-bold text-rose-500">Prototipo en fase de desarrollo</p>
              )}
            </div>

            <p className="text-zinc-300 text-lg leading-relaxed mb-8">{vehicle.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                <p className="text-sm text-zinc-500 mb-1">Año de Modelo</p>
                <p className="text-xl font-bold text-white">{vehicle.year}</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                <p className="text-sm text-zinc-500 mb-1">Estado</p>
                <p className="text-xl font-bold text-white">
                  {vehicle.status === 'AVAILABLE' ? 'Disponible' : vehicle.status === 'RESERVED' ? 'Apartado' : 'Vendido'}
                </p>
              </div>
              {!vehicle.isConcept && (
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                  <p className="text-sm text-zinc-500 mb-1">Kilometraje</p>
                  <p className="text-xl font-bold text-white">{vehicle.mileage} km</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              {!vehicle.isConcept ? (
                <>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="flex-1 bg-transparent border-2 border-zinc-700 hover:border-white text-white font-bold py-4 rounded-xl transition-all uppercase tracking-widest text-xs"
                  >
                    Agendar Prueba
                  </button>
                  <button 
                    onClick={handleReserve}
                    disabled={isProcessingPayment}
                    className="flex-1 bg-rose-600 hover:bg-rose-700 disabled:bg-zinc-800 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-rose-900/20 uppercase tracking-widest text-xs"
                  >
                    {isProcessingPayment ? 'Conectando con banco...' : 'Apartar por $500 USD'}
                  </button>
                </>
              ) : (
                <button className="w-full bg-white hover:bg-zinc-200 text-black font-bold py-4 rounded-xl transition-colors uppercase tracking-widest text-xs">
                  Notificarme al entrar en producción
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <TestDriveModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        vehicleModel={vehicle.model}
        vehicleId={vehicle.id}
      />
    </>
  );
}