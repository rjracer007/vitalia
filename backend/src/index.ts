// backend/src/index.ts
import express, { Request, Response } from 'express';
import cors from 'cors';

import checkoutRoutes from './routes/checkout';
import userRoutes from './routes/users';
import vehicleRoutes from './routes/vehicles';
import appointmentRoutes from './routes/appointments';
import authRoutes from './routes/auth'; // <-- 1. Importamos la ruta

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors()); 
app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Servidor Vitalia en línea 🏎️' });
});

app.use('/api/checkout', checkoutRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/auth', authRoutes); // <-- 2. Inyectamos las rutas de registro/login
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor del concesionario corriendo en http://localhost:${PORT}`);
});