const express = require('express');
const router = express.Router();
const authMiddleware = require('../utils/authMiddleware');
const Payment = require('../models/Payment');

/**
 * @swagger
 * tags:
 *   name: Pagos Online
 *   description: Gestión de pagos de coseguros y turnos
 */

/**
 * @swagger
 * /api/pagos/checkout:
 *   post:
 *     summary: Realizar pago
 *     description: Simula el pago de un coseguro o turno y devuelve el estado APROBADO.
 *     tags: [Pagos Online]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - concepto
 *               - monto
 *               - metodoPago
 *             properties:
 *               turnoId:
 *                 type: string
 *               concepto:
 *                 type: string
 *               monto:
 *                 type: number
 *               metodoPago:
 *                 type: string
 *                 enum: [TARJETA, BILLETERA_VIRTUAL]
 *     responses:
 *       201:
 *         description: Pago procesado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 */
router.post('/checkout', authMiddleware, async (req, res) => {
    try {
        const { turnoId, concepto, monto, metodoPago } = req.body;
        
        const nuevoPago = new Payment({
            pacienteId: req.user.id,
            turnoId,
            concepto,
            monto,
            metodoPago,
            estado: 'APROBADO' // Simulación automática
        });
        
        await nuevoPago.save();
        
        res.status(201).json({ message: 'Pago procesado exitosamente', pago: nuevoPago });
    } catch (error) {
        res.status(500).json({ message: 'Error procesando pago', error: error.message });
    }
});

/**
 * @swagger
 * /api/pagos/historial:
 *   get:
 *     summary: Historial de pagos
 *     description: Retorna los pagos realizados por el paciente.
 *     tags: [Pagos Online]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pagos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Payment'
 */
router.get('/historial', authMiddleware, async (req, res) => {
    try {
        const pagos = await Payment.find({ pacienteId: req.user.id }).sort({ fechaPago: -1 });
        res.json(pagos);
    } catch (error) {
        res.status(500).json({ message: 'Error obteniendo historial de pagos', error: error.message });
    }
});

module.exports = router;
