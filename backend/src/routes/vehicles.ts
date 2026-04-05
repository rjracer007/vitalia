// backend/src/routes/vehicles.ts
import { Router, Request, Response } from 'express';
import prisma from '../prisma/client';

const router = Router();

// GET /api/vehicles -> Obtiene todo el catálogo
router.get('/', async (req: Request, res: Response) => {
  try {
    const vehicles = await prisma.vehicle.findMany();
    res.json(vehicles);
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    res.status(500).json({ error: 'Error interno al obtener los vehículos' });
  }
});

// GET /api/vehicles/:id -> Obtiene un vehículo específico
router.get('/:id', async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    const vehicle = await prisma.vehicle.findUnique({
      where: { id }
    });

    if (!vehicle) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    res.json(vehicle);
  } catch (error) {
    console.error('Error fetching vehicle details:', error);
    res.status(500).json({ error: 'Error al obtener los detalles del vehículo' });
  }
});

// POST /api/vehicles -> Crear un nuevo vehículo (Ideal para el Admin)
router.post('/', async (req: Request, res: Response): Promise<any> => {
  try {
    const { make, model, year, price, mileage, status, isConcept, description, images } = req.body;

    // Validación básica
    if (!make || !model || !year || !description || !images) {
      return res.status(400).json({ error: 'Faltan campos obligatorios para crear el vehículo' });
    }

    const newVehicle = await prisma.vehicle.create({
      data: {
        make,
        model,
        year: Number(year),
        price: price ? Number(price) : null,
        mileage: mileage ? Number(mileage) : 0,
        status: status || 'AVAILABLE',
        isConcept: Boolean(isConcept),
        description,
        images, // Debe ser un arreglo de strings con las URLs de las imágenes
      }
    });

    res.status(201).json({ message: 'Vehículo agregado al inventario', vehicle: newVehicle });
  } catch (error) {
    console.error('Error creating vehicle:', error);
    res.status(500).json({ error: 'Error interno al guardar el vehículo' });
  }
});

// DELETE /api/vehicles/:id -> Eliminar un vehículo
router.delete('/:id', async (req: Request, res: Response): Promise<any> => {
  try {
    const { id } = req.params;

    // Primero verificamos si el vehículo existe
    const existingVehicle = await prisma.vehicle.findUnique({ where: { id } });
    if (!existingVehicle) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    // Si existe, lo eliminamos
    await prisma.vehicle.delete({
      where: { id }
    });

    res.json({ message: 'Vehículo eliminado exitosamente del catálogo' });
  } catch (error) {
    console.error('Error deleting vehicle:', error);
    res.status(500).json({ error: 'Error al intentar eliminar el vehículo' });
  }
});

export default router;