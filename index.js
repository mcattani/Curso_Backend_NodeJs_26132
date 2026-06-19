// index.js
// Punto de entrada del servidor

// Importamos los módulos necesarios
import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

// Importamos los middlewares a usar
import loggerMiddleware from './src/middleware/loggerMiddleware.js';
import notFoundMiddleware from './src/middleware/notFoundMiddleware.js';
import authMiddleware from './src/middleware/authMiddleware.js';

// Importamos las rutas
import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';

// Creamos una instancia de Express
const app = express();

// Iniciamos CORS (configuración básica, permitiendo todos los orígenes)
app.use(cors());

// Middleware para parsear JSON en las solicitudes
app.use(bodyParser.json());

// Middleware para debug
app.use(loggerMiddleware);

// Ruta de autenticación
app.use('/auth', authRoutes);

// Ruta de productos con autenticación
app.use('/api', authMiddleware, productsRoutes);

// Middleware de error 404
app.use(notFoundMiddleware);

// Declaramos puerto e iniciamos servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});