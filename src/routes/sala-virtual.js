const express = require('express');
const router = express.Router();
const authMiddleware = require('../utils/authMiddleware');
const Appointment = require('../models/Appointment');
const crypto = require('crypto');

/**
 * @swagger
 * tags:
 *   name: Sala Virtual
 *   description: Integración de videollamadas
 */

/**
 * @swagger
 * /api/sala-virtual/token/{turnoId}:
 *   get:
 *     summary: Obtener token/link de videollamada
 *     description: Genera y retorna un link para acceder a la sala virtual del turno especificado.
 *     tags: [Sala Virtual]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *     responses:
 *       200:
 *         description: Link generado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 link:
 *                   type: string
 *       403:
 *         description: Turno no corresponde al usuario
 *       404:
 *         description: Turno no encontrado
 */
router.get('/token/:turnoId', authMiddleware, async (req, res) => {
    try {
        const turno = await Appointment.findById(req.params.turnoId);
        
        if (!turno) {
            return res.status(404).json({ message: 'Turno no encontrado' });
        }
        
        // Verificar que el turno pertenezca al paciente
        if (turno.pacienteId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Acceso denegado a este turno' });
        }

        // Generar un link mock de videollamada si no existe
        if (!turno.linkVideollamada) {
            const mockToken = crypto.randomBytes(16).toString('hex');
            turno.linkVideollamada = `https://meet.healthgrid.com/${req.params.turnoId}?token=${mockToken}`;
            await turno.save();
        }

        res.json({ link: turno.linkVideollamada });
    } catch (error) {
        res.status(500).json({ message: 'Error al generar token de sala virtual', error: error.message });
    }
});

module.exports = router;
