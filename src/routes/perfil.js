const express = require('express');
const router = express.Router();
const authMiddleware = require('../utils/authMiddleware');
const User = require('../models/User');

/**
 * @swagger
 * tags:
 *   name: Perfil y Notificaciones
 *   description: Gestión del perfil del ciudadano
 */

/**
 * @swagger
 * /api/perfil:
 *   get:
 *     summary: Obtener perfil
 *     description: Retorna los datos del usuario logueado.
 *     tags: [Perfil y Notificaciones]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del usuario
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 */
router.get('/', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error consultando perfil', error: error.message });
    }
});

/**
 * @swagger
 * /api/perfil:
 *   put:
 *     summary: Actualizar perfil
 *     description: Permite actualizar datos de contacto del usuario.
 *     tags: [Perfil y Notificaciones]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               obraSocial:
 *                 type: string
 *               nroAfiliado:
 *                 type: string
 *     responses:
 *       200:
 *         description: Perfil actualizado
 */
router.put('/', authMiddleware, async (req, res) => {
    try {
        const allowedUpdates = ['telefono', 'email', 'obraSocial', 'nroAfiliado'];
        const updates = {};
        
        for (const key of allowedUpdates) {
            if (req.body[key] !== undefined) {
                updates[key] = req.body[key];
            }
        }
        
        const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error actualizando perfil', error: error.message });
    }
});

/**
 * @swagger
 * /api/perfil/test-notificacion:
 *   post:
 *     summary: Enviar notificación de prueba (Sockets)
 *     description: Dispara un evento Socket.io para probar la recepción en el cliente del usuario logueado.
 *     tags: [Perfil y Notificaciones]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               mensaje:
 *                 type: string
 *     responses:
 *       200:
 *         description: Evento emitido
 */
router.post('/test-notificacion', authMiddleware, (req, res) => {
    try {
        const io = req.app.get('io');
        const mensaje = req.body.mensaje || 'Esta es una notificación de prueba de Health Grid';
        const userId = req.user.id;
        
        // Emitir evento 'nueva_notificacion' a la sala del usuario
        io.to(`user_${userId}`).emit('nueva_notificacion', {
            fecha: new Date(),
            titulo: 'Alerta de sistema',
            cuerpo: mensaje
        });
        
        res.json({ message: 'Notificación enviada al socket del usuario', userId });
    } catch (error) {
        res.status(500).json({ message: 'Error enviando notificación', error: error.message });
    }
});

module.exports = router;
