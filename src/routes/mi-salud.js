const express = require('express');
const router = express.Router();
const authMiddleware = require('../utils/authMiddleware');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const LabResult = require('../models/LabResult');

/**
 * @swagger
 * tags:
 *   name: Mi Salud
 *   description: Información médica del paciente
 */

/**
 * @swagger
 * /api/mi-salud/turnos:
 *   get:
 *     summary: Obtener próximos turnos
 *     description: Retorna la lista de turnos próximos del paciente logueado.
 *     tags: [Mi Salud]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de turnos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Appointment'
 *       401:
 *         description: No autorizado
 */
router.get('/turnos', authMiddleware, async (req, res) => {
    try {
        const turnos = await Appointment.find({ pacienteId: req.user.id });
        res.json(turnos);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving turnos', error: error.message });
    }
});

/**
 * @swagger
 * /api/mi-salud/recetas:
 *   get:
 *     summary: Obtener recetas
 *     description: Retorna la lista de recetas del paciente.
 *     tags: [Mi Salud]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de recetas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Prescription'
 */
router.get('/recetas', authMiddleware, async (req, res) => {
    try {
        const recetas = await Prescription.find({ pacienteId: req.user.id });
        res.json(recetas);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving recetas', error: error.message });
    }
});

/**
 * @swagger
 * /api/mi-salud/laboratorio:
 *   get:
 *     summary: Obtener resultados de estudios
 *     description: Retorna los resultados de laboratorio del paciente.
 *     tags: [Mi Salud]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resultados de laboratorio
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/LabResult'
 */
router.get('/laboratorio', authMiddleware, async (req, res) => {
    try {
        const resultados = await LabResult.find({ pacienteId: req.user.id });
        res.json(resultados);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving lab results', error: error.message });
    }
});

module.exports = router;
