// backend/src/routes/checkout.ts
import { Router, Request, Response } from 'express';
import Stripe from 'stripe';

const router = Router();

// INICIALIZAR STRIPE
// OJO: En producción esto DEBE ir en un archivo .env. 
// Por ahora usaremos tu clave de prueba (test key) aquí directamente.
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_TU_CLAVE_LARGA_AQUI';
const stripe = new Stripe(STRIPE_SECRET_KEY);

// POST /api/checkout/create-session -> Generar el link de pago
router.post('/create-session', async (req: Request, res: Response): Promise<any> => {
  try {
    const { vehicleId, vehicleModel, vehicleMake, imageUrl } = req.body;

    if (!vehicleId || !vehicleModel) {
      return res.status(400).json({ error: 'Faltan datos del vehículo' });
    }

    // Creamos la sesión de pago hospedada por Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Reserva Exclusiva: ${vehicleMake} ${vehicleModel}`,
              description: 'Depósito reembolsable para asegurar la compra del vehículo.',
              images: imageUrl ? [imageUrl] : [], // Stripe mostrará la foto del auto en el ticket de cobro
            },
            // Stripe maneja los precios en CENTAVOS para evitar errores decimales. 
            // $500.00 USD = 50000 centavos
            unit_amount: 50000, 
          },
          quantity: 1,
        },
      ],
      // ¿A dónde enviamos al usuario cuando termine de pagar o si cancela?
      success_url: `http://localhost:3000/vehiculos/${vehicleId}?success=true`,
      cancel_url: `http://localhost:3000/vehiculos/${vehicleId}?canceled=true`,
    });

    // Devolvemos la URL segura al frontend
    res.json({ url: session.url });
  } catch (error) {
    console.error('Error al crear la sesión de Stripe:', error);
    res.status(500).json({ error: 'Error interno al procesar la pasarela de pagos' });
  }
});

export default router;