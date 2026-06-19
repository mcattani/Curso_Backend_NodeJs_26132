/* El controlador se encarga de manejar la lógica de las rutas, 
qué hacer cuando se recibe una solicitud en una ruta específica. 
Aquí es donde se llaman a los servicios para obtener información de la base de datos o 
realizar operaciones y se devuelve la respuesta al cliente.*/

import {
    getAllProductsService,
    getProductByIdService,
    createProductService,
    updateProductByIdService,
    deleteProductByIdService,
    getProductsByCategoryAndPriceService
} from "../services/products.service.js";

// Obtener todos los productos (con filtros opcionales)
export const getAllProducts = async (req, res) => {
    try {
        const { category, price } = req.query;
        let products;
        // Si se reciben filtros de categoría o precio, los aplicamos, sino obtenemos todos los productos
        if (category || price) {
            // Convertimos el precio a número si se proporciona, sino lo dejamos como undefined
            const parsedPrice = price ? Number(price) : undefined;
            products = await getProductsByCategoryAndPriceService(category, parsedPrice);
        } else {
            products = await getAllProductsService();
        }

        // Si no se encontraron productos, respondemos con un mensaje adecuado
        if (products.length === 0) {
            return res.status(404).json({ message: 'No se encontraron productos' });
        }

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Error interno del servidor' });
    }
};

// Obtener un producto por su ID
export const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        
        // Si no se proporciones ID, respondemos con un mensaje de error
        if (!productId) {
            return res.status(400).json({ error: 'El ID es requerido' });
        }

        const product = await getProductByIdService(productId);
        res.status(200).json(product);
    } catch (error) {
        // Si el servicio lanza un error de "no encontrado", respondemos con 404
        if (error.message.includes('no encontrado')) {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// Crear un nuevo producto
export const createProduct = async (req, res) => {
    try {
        const { nombre, categoria, precio, stock } = req.body;
        
        // Validación básica de entrada en el controlador
        if (!nombre || !categoria || precio === undefined || stock === undefined) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        const newProduct = await createProductService(nombre, categoria, Number(precio), Number(stock));
        res.status(201).json(newProduct);
    } catch (error) {
        // Capturamos errores de validación de negocio del servicio (precio < 0, nombre duplicado, etc.)
        res.status(400).json({ error: error.message });
    }
};

// Actualizar un producto
export const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const updatedData = req.body;

        if (!productId) {
            return res.status(400).json({ error: 'El ID es requerido' });
        }

        const updatedProduct = await updateProductByIdService(productId, updatedData);
        res.status(200).json(updatedProduct);
    } catch (error) {
        if (error.message.includes('no existe')) {
            return res.status(404).json({ error: error.message });
        }
        res.status(400).json({ error: error.message });
    }
};

// Eliminar un producto
export const deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;

        if (!productId) {
            return res.status(400).json({ error: 'El ID es requerido' });
        }

        await deleteProductByIdService(productId);
        res.status(200).json({ message: `Producto con ID ${productId} eliminado correctamente` });
    } catch (error) {
        if (error.message.includes('no existe')) {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};
