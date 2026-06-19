// authMiddleware.js
// Middleware para verificar el token de autenticación

import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secretKey = process.env.JWT_SECRET_KEY;

// Middleware para verificar el token
export default function authMiddleware(req, res, next){
    // Verificamos si existe la cabecera Authorization
    const authHeader = req.headers['authorization'];
    // Si no existe, devolvemos error
    if (!authHeader) return res.status(401).json({error: 'No se ha proporcionado un token'});
    // Obtenemos el token de la cabecera (posición 1 en el array)
    const token = authHeader.split(' ')[1];
    // Si no hay token, devolvemos error
    if (!token) return res.status(401).json({error: 'No se ha proporcionado un token'});

    // Verificamos el token
    jwt.verify(token, secretKey, (err) => {
        if (err) return res.sendStatus(403);
        next();
    });
}