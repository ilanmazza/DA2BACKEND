const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         pacienteId:
 *           type: string
 *         turnoId:
 *           type: string
 *         concepto:
 *           type: string
 *         monto:
 *           type: number
 *         metodoPago:
 *           type: string
 *           enum: [TARJETA, BILLETERA_VIRTUAL]
 *         estado:
 *           type: string
 *           enum: [PENDIENTE, APROBADO, RECHAZADO]
 *         fechaPago:
 *           type: string
 *           format: date-time
 */
const paymentSchema = new mongoose.Schema({
  pacienteId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  turnoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  concepto: { type: String, required: true },
  monto: { type: Number, required: true },
  metodoPago: { type: String, enum: ['TARJETA', 'BILLETERA_VIRTUAL'], required: true },
  estado: { type: String, enum: ['PENDIENTE', 'APROBADO', 'RECHAZADO'], default: 'PENDIENTE' },
  fechaPago: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
