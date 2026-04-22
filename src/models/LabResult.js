const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     LabResult:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         pacienteId:
 *           type: string
 *         estudio:
 *           type: string
 *         fechaRealizacion:
 *           type: string
 *           format: date-time
 *         resultados:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               parametro:
 *                 type: string
 *               valor:
 *                 type: string
 *               unidad:
 *                 type: string
 *               rangoReferencia:
 *                 type: string
 *               fueraDeRango:
 *                 type: boolean
 *         observaciones:
 *           type: string
 *         estado:
 *           type: string
 *           enum: [PENDIENTE, FINALIZADO]
 */
const labResultSchema = new mongoose.Schema({
  pacienteId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  estudio: { type: String, required: true },
  fechaRealizacion: { type: Date, required: true },
  resultados: [{
    parametro: String,
    valor: String,
    unidad: String,
    rangoReferencia: String,
    fueraDeRango: { type: Boolean, default: false }
  }],
  observaciones: { type: String },
  estado: { type: String, enum: ['PENDIENTE', 'FINALIZADO'], default: 'FINALIZADO' }
}, { timestamps: true });

module.exports = mongoose.model('LabResult', labResultSchema);
