# Portal del Paciente y Telemedicina (Módulo 8) - Backend

Este modulo forma parte del sistema "Health Grid". Provee la API RESTful y el servicio de notificaciones en tiempo real para el portal web del paciente.

## Requisitos
- Node.js (v18 o superior recomendado)
- NPM

## Instalación y Ejecución

1. Clonar el repositorio y navegar a esta carpeta (`BACK`).
2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Configurar variables de entorno (opcional):
   - Copiar `.env.example` a `.env`:
     ```bash
     cp .env.example .env
     ```
   - Editar `.env` con tus credenciales de MongoDB Atlas (opcional; si no se configura, se usa in-memory)
4. Ejecutar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

## Configuración de Base de Datos

El proyecto soporta **dos modos de operación**:

### Modo Automático (Recomendado para desarrollo) - `DB_MODE=auto`
- **Intenta conectarse primero a MongoDB Atlas** usando las credenciales en `.env`
- **Si Atlas no está disponible, cae automáticamente a mongodb-memory-server**
- Base de datos temporal en memoria que se reinicia al detener el servidor

### Modo Atlas (`DB_MODE=atlas`)
- Requiere credenciales válidas de MongoDB Atlas en `.env`
- Si la conexión falla, el servidor no arranca

### Modo Memoria (`DB_MODE=memory`)
- Solo usa `mongodb-memory-server` (base de datos temporal en memoria)
- No requiere configuración de Atlas

### Variables de Entorno

```
# Modo de conexión (auto|atlas|memory)
DB_MODE=auto

# Para MongoDB Atlas, proporciona CUALQUIERA de:

# Opción 1: URI completa
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority

# Opción 2: Componentes (se construye la URI automáticamente)
MONGODB_USER=tu_usuario
MONGODB_PASS=tu_contraseña
MONGODB_HOST=cluster0.mongodb.net
MONGODB_NAME=tu_base_datos
MONGODB_PORT=27017
MONGODB_PARAMS=retryWrites=true&w=majority

# Puerto del servidor
PORT=3000
```

## Documentación y Testeo de la API

La documentación interactiva de la API está accesible mediante Swagger. 
Una vez que el servidor esté corriendo, abre tu navegador en:
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

### Autenticación para Pruebas (Mock Core)
El "Core" (Módulo 10) maneja la autenticación en "Health Grid". Para que nuestro módulo sea funcional de forma independiente y podamos testear, incluye un simulador (Mock) de Login que devuelve un JSON Web Token válido.

1. Ve al endpoint `POST /api/auth/mock-login`.
2. Presiona "Try it out", ingresa cualquier dato falso en el Body JSON (por ej. dni, email, nombre) y presiona "Execute".
3. Copia el string del `"token"` de la respuesta.
4. Sube al tope de la página, haz click en el botón verde **"Authorize"** y pega tu token. A partir de ahora estarás autorizado (simulando un ciudadano logueado) y podrás probar los demás endpoints protegidos por JWT.

## Notificaciones en Tiempo Real (Socket.io)
Para comprobar que el servidor de WebSockets funciona y transmite alertas a la plataforma web:
1. Abre [http://localhost:3000/test-sockets.html](http://localhost:3000/test-sockets.html) en una nueva pestaña del navegador.
2. Ingresa el **User ID** (el campo `user.id` devuelto en la respuesta del endpoint *mock-login*).
3. Estando Autorizado en Swagger, dispara una notificación de prueba en el endpoint `POST /api/perfil/test-notificacion`.
4. Verás la notificación push aparecer inmediatamente en la pestaña HTML de test.

