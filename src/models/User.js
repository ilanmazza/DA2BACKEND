const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - nombre
 *         - apellido
 *         - dni
 *         - email
 *       properties:
 *         id:
 *           type: string
 *           description: ID autogenerado del usuario
 *         nombre:
 *           type: string
 *           description: Nombre del paciente
 *         apellido:
 *           type: string
 *           description: Apellido del paciente
 *         dni:
 *           type: string
 *           description: Documento de identidad
 *         email:
 *           type: string
 *           description: Correo electrónico
 *         telefono:
 *           type: string
 *         obraSocial:
 *           type: string
 *         nroAfiliado:
 *           type: string
 */
const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  dni: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  telefono: { type: String },
  obraSocial: { type: String },
  nroAfiliado: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
