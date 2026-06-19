// products.routes.js
// Rutas para la ruta /api/products

import express from 'express';

const router = express.Router();

// Importamos el controlador 
import { 
    getAllProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} from '../controllers/products.controller.js';

// Solo definimos rutas y quien las maneja, la lógica se mueve a los controladores

// Rutas de productos
router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);
router.post("/products/create", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;