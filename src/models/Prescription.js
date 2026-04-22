const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Prescription:
 *       type: object
 *       required:
 *         - pacienteId
 *         - medicoId
 *         - medicamento
 *         - dosis
 *       properties:
 *         id:
 *           type: string
 *         pacienteId:
 *           type: string
 *         medicoId:
 *           type: string
 *         medicamento:
 *           type: string
 *         dosis:
 *           type: string
 *         indicaciones:
 *           type: string
 *         fechaEmision:
 *           type: string
 *           format: date-time
 *         estado:
 *           type: string
 *           enum: [VIGENTE, USADA, VENCIDA]
 */
const prescriptionSchema = new mongoose.Schema({
  pacienteId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  medicoId: { type: String, required: true },
  medicamento: { type: String, required: true },
  dosis: { type: String, required: true },
  indicaciones: { type: String },
  fechaEmision: { type: Date, default: Date.now },
  estado: { type: String, enum: ['VIGENTE', 'USADA', 'VENCIDA'], default: 'VIGENTE' }
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);
