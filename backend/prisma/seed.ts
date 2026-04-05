// backend/prisma/seed.ts
import { PrismaClient, Role, VehicleStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando el sembrado de datos (Seeding)...');

  // Limpiar datos existentes para evitar duplicados al re-ejecutar
  await prisma.vehicle.deleteMany();
  await prisma.user.deleteMany();

  // 1. Crear un Usuario Administrador de prueba usando el Enum 'Role'
  const admin = await prisma.user.create({
    data: {
      name: 'Tiven Admin',
      email: 'admin@vitalia.com',
      password: 'password_encriptado_aqui',
      role: Role.ADMIN, // <-- Corregido
    },
  });

  // 2. Crear los Vehículos de Vitalia usando el Enum 'VehicleStatus'
  const vehicles = [
    {
      make: 'Vitalia',
      model: 'X-Terrain SUV',
      year: 2026,
      price: 85000,
      mileage: 0,
      status: VehicleStatus.AVAILABLE, // <-- Corregido
      isConcept: false,
      description: 'El SUV definitivo que combina lujo interior con capacidades todoterreno sin precedentes. Diseñado para dominar cualquier paisaje.',
      images: ['https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=1200'],
    },
    {
      make: 'Vitalia',
      model: 'V-Zero Race Car',
      year: 2027,
      price: null,
      status: VehicleStatus.AVAILABLE, // <-- Corregido
      isConcept: true,
      description: 'Nuestra visión para el futuro del automovilismo. Aerodinámica activa y chasis de fibra de carbono ultraligero.',
      images: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200'],
    },
    {
      make: 'Vitalia',
      model: 'Aero Sports Motorcycle',
      year: 2026,
      price: null,
      status: VehicleStatus.AVAILABLE, // <-- Corregido
      isConcept: true,
      description: 'Desafiando la física de las dos ruedas con un carenado inspirado en la industria aeroespacial.',
      images: ['https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=1200'],
    },
    {
      make: 'Vitalia',
      model: 'Street Supermotard',
      year: 2026,
      price: 15500,
      mileage: 0,
      status: VehicleStatus.AVAILABLE, // <-- Corregido
      isConcept: false,
      description: 'Agilidad pura para el entorno urbano. La combinación perfecta entre potencia y bajo peso.',
      images: ['https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=1200'],
    },
  ];

  for (const vehicle of vehicles) {
    await prisma.vehicle.create({
      data: vehicle,
    });
  }

  console.log('✅ Seeding completado con éxito.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });