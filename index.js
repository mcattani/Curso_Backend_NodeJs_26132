/*1.​ Instalar y configurar JWT:
    X Agrega las dependencias jsonwebtoken y body-parser a tu proyecto.
    X​ Crea las variables de entorno necesarias para almacenar tu clave secreta.
    X Implementa la lógica para generar un token JWT cuando un usuario inicie
sesión correctamente.
2.​ Middleware de acceso:
    X​ Crea una función middleware que intercepte las peticiones antes de que
lleguen a los controladores.
    X​ Extrae el token desde el header Authorization y verifica su validez utilizando
    la lógica de JWT.
    X​ Si el token es válido, permite el acceso; de lo contrario, devuelve un error de
    autenticación.
3.​ Implementar la Validación de Usuarios
    X​ Aplica el middleware en las rutas que requieran autenticación (por ejemplo,
    rutas para obtener o modificar datos en Firestore).
    X​ Prueba el flujo enviando peticiones con y sin tokens válidos para asegurarte
    de que el sistema funcione correctamente.*/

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