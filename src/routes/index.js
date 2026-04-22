const express = require('express');
const router = express.Router();

const miSaludRoutes = require('./mi-salud');
const salaVirtualRoutes = require('./sala-virtual');
const pagosRoutes = require('./pagos');
const perfilRoutes = require('./perfil');
const authRoutes = require('./auth');

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health check endpoint
 *     description: Verifica que la API esté funcionando correctamente.
 *     tags: [General]
 *     responses:
 *       200:
 *         description: El servidor está funcionando
 */
router.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Portal del Paciente API running' });
});

// Registrar rutas
router.use('/auth', authRoutes);
router.use('/mi-salud', miSaludRoutes);
router.use('/sala-virtual', salaVirtualRoutes);
router.use('/pagos', pagosRoutes);
router.use('/perfil', perfilRoutes);

module.exports = router;
