// auth.controller.js
// Controller para la ruta /auth

import { generateToken } from '../utils/token-generator.js';

// Hardcodeamos un usuario para probar
const default_user = {
    id: 1,
    email: "user@email.com",
    password: 'Prueba123!',
};

export async function login(req, res){
    // Obtenemos los datos del body
    const { email, password } = req.body;

    if (email === default_user.email && password === default_user.password){
        // Si el usuario es correcto, generamos un token
        const token = generateToken(default_user);
        res.status(200).json({token});
    } else {
        // Si el usuario es incorrecto, devolvemos un error
        res.status(401).json({error: 'Credenciales inválidas'});
    }
}

