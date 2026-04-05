// backend/src/routes/users.ts
import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import prisma from '../prisma/client';

const router = Router();

// PUT /api/users/profile -> Actualizar datos del usuario
router.put('/profile', async (req: Request, res: Response): Promise<any> => {
  try {
    const { userId, name, newPassword } = req.body;

    if (!userId) {
      return res.status(400).json({ error: 'Falta la identificación del usuario' });
    }

    // Preparamos el objeto con los datos que se van a actualizar
    const updateData: any = {};
    
    if (name) {
      updateData.name = name;
    }
    
    if (newPassword && newPassword.length >= 6) {
      updateData.password = await bcrypt.hash(newPassword, 10);
    }

    // Actualizamos en PostgreSQL
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      // Le decimos a Prisma que NO nos devuelva la contraseña por seguridad
      select: { id: true, name: true, email: true, role: true } 
    });

    res.json({ message: 'Perfil actualizado con éxito', user: updatedUser });
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({ error: 'Error interno al actualizar los datos' });
  }
});

export default router;