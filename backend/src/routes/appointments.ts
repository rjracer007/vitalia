// backend/src/routes/appointments.ts
import { Router, Request, Response } from 'express';
import prisma from '../prisma/client';

const router = Router();

// POST /api/appointments -> Agendar una nueva cita
router.post('/', async (req: Request, res: Response): Promise<any> => {
  try {
    // Extraemos los datos enviados desde el frontend
    const { userId, vehicleId, date } = req.body;

    // Validación básica
    if (!userId || !vehicleId || !date) {
      return res.status(400).json({ error: 'Faltan datos requeridos (userId, vehicleId, date)' });
    }

    // Creamos la cita en la base de datos
    const appointment = await prisma.appointment.create({
      data: {
        userId,
        vehicleId,
        date: new Date(date), // Convertimos el string a formato Fecha
      }
    });

    res.status(201).json({ message: 'Cita agendada exitosamente', appointment });
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ error: 'Error interno al agendar la cita' });
  }
});

// GET /api/appointments -> Ver todas las citas (Ideal para el dashboard Admin)
router.get('/', async (req: Request, res: Response) => {
  try {
    // Usamos "include" para traer los datos del usuario y del auto relacionados a la cita
    const appointments = await prisma.appointment.findMany({
      include: {
        user: { select: { name: true, email: true } },
        vehicle: { select: { make: true, model: true } }
      }
    });
    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ error: 'Error al obtener las citas' });
  }
});

export default router;