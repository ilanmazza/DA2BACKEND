const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const seedDataForUser = require('../utils/seed');

/**
 * @swagger
 * tags:
 *   name: Auth (Mock)
 *   description: Endpoints de simulación de Autenticación del Módulo Core
 */

/**
 * @swagger
 * /api/auth/mock-login:
 *   post:
 *     summary: Logueo de simulación
 *     description: Retorna un JWT válido para probar los endpoints protegidos. Crea el usuario si no existe.
 *     tags: [Auth (Mock)]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - dni
 *               - email
 *               - nombre
 *               - apellido
 *             properties:
 *               dni:
 *                 type: string
 *               email:
 *                 type: string
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 user:
 *                   $ref: '#/components/schemas/User'
 */
router.post('/mock-login', async (req, res) => {
    try {
        const { dni, email, nombre, apellido } = req.body;
        
        let user = await User.findOne({ dni });
        if (!user) {
            user = new User({ dni, email, nombre, apellido });
            await user.save();
        }

        const token = jwt.sign(
            { id: user._id, dni: user.dni, role: 'PACIENTE' },
            process.env.JWT_SECRET || 'supersecret_health_grid',
            { expiresIn: '24h' }
        );

        // Seedear datos de ejemplo para el usuario
        const seeded = await seedDataForUser(user._id);

        res.json({ token, user, dataSeed: seeded ? 'Datos de ejemplo cargados' : 'Ya tenía datos' });
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error: error.message });
    }
});

module.exports = router;
