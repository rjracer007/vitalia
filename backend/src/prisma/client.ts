// backend/src/prisma/client.ts
import { PrismaClient } from '@prisma/client';

// Instanciamos Prisma Client para interactuar con la base de datos
const prisma = new PrismaClient();

export default prisma;