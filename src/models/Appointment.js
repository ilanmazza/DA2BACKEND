const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Appointment:
 *       type: object
 *       required:
 *         - pacienteId
 *         - medicoId
 *         - especialidad
 *         - fechaHora
 *       properties:
 *         id:
 *           type: string
 *         pacienteId:
 *           type: string
 *         medicoId:
 *           type: string
 *         especialidad:
 *           type: string
 *         fechaHora:
 *           type: string
 *           format: date-time
 *         sede:
 *           type: string
 *         estado:
 *           type: string
 *           enum: [PENDIENTE, CONFIRMADO, CANCELADO, ATENDIDO]
 *         tipo:
 *           type: string
 *           enum: [PRESENCIAL, TELEMEDICINA]
 *         linkVideollamada:
 *           type: string
 */
const appointmentSchema = new mongoose.Schema({
  pacienteId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  medicoId: { type: String, required: true }, // Referencia a Módulo 10 Core
  especialidad: { type: String, required: true },
  fechaHora: { type: Date, required: true },
  sede: { type: String },
  estado: { type: String, enum: ['PENDIENTE', 'CONFIRMADO', 'CANCELADO', 'ATENDIDO'], default: 'PENDIENTE' },
  tipo: { type: String, enum: ['PRESENCIAL', 'TELEMEDICINA'], default: 'PRESENCIAL' },
  linkVideollamada: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
