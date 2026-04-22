require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const connectDB = require('./config/database');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const routes = require('./routes/index');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*', // En producción debería restringirse
        methods: ['GET', 'POST', 'PUT', 'DELETE']
    }
});

const path = require('path');
const seedDatabase = require('./utils/seed');

// Conectar a MongoDB y ejecutar seed
(async () => {
  await connectDB();
  await seedDatabase();
})();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Swagger Docs (Accesible en /api-docs)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas Principales
app.use('/api', routes);

// Configurar WebSockets
io.on('connection', (socket) => {
    console.log(`Nuevo cliente conectado: ${socket.id}`);
    
    // Aquí puedes manejar eventos de socket, ej. suscripción a notificaciones
    socket.on('subscribe_notifications', (userId) => {
        socket.join(`user_${userId}`);
        console.log(`Cliente ${socket.id} suscrito a notificaciones de user_${userId}`);
    });

    socket.on('disconnect', () => {
        console.log(`Cliente desconectado: ${socket.id}`);
    });
});

// Exportar io para usarlo en otras partes de la app (ej. controladores)
app.set('io', io);

// Start server
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
    console.log(`Documentación Swagger disponible en http://localhost:${PORT}/api-docs`);
});
