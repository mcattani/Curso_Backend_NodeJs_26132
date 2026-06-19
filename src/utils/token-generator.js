// token-generator.js
// Función para generar nuevos tokens

import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secretKey = process.env.JWT_SECRET_KEY;

// Función para generar un token
export function generateToken(userData){
    const user = {id: userData.id, email: userData.email};
    const expiration = {expiresIn: '1h'};
    // Generamos el token con los datos del usuario, la clave secreta y la fecha de expiración
    return jwt.sign(user, secretKey, expiration);
}