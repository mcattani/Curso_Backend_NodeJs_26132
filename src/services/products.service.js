// products.service.js
/* La capa de servicios se encarga de la lógica de negocio y de interactuar con los modelos para obtener o modificar los datos. 
En este caso, el servicio de productos se encarga de manejar la lógica relacionada con los productos, como obtener todos los productos, crear un nuevo producto, etc.*/

import * as productsModel from '../models/products.models.js';

// Método para obtener todos los productos
export const getAllProductsService = async () => {
    return await productsModel.getAllProductsModel();
};

// Método para obtener un producto por su ID
export const getProductByIdService = async (id) => {
    const product = await productsModel.getProductByIdModel(id);
    // Si el producto no existe, lanzamos un error
    if (!product) {
        throw new Error(`Producto con ID ${id} no encontrado`);
    }
    return product;
};

// Método para guardar un producto
export const createProductService = async (nombre, categoria, precio, stock) => {
    // Validaciones de datos
    if (precio <= 0) throw new Error("El precio debe ser un número mayor a 0");
    if (stock < 0) throw new Error("El stock no puede ser negativo");

    // Validación: nombre único
    const products = await productsModel.getAllProductsModel();
    const exists = products.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
    if (exists) {
        throw new Error("Ya existe un producto con ese nombre");
    }
    return await productsModel.createProductModel(nombre, categoria, precio, stock);
};

// Método para eliminar un producto por su ID
export const deleteProductByIdService = async (id) => {
    const product = await productsModel.getProductByIdModel(id);
    // Si el producto no existe, lanzamos un error
    if (!product) {
        throw new Error(`No se puede eliminar: Producto con ID ${id} no existe`);
    }
    return await productsModel.deleteProductByIdModel(id);
};

// Método para actualizar un producto por su ID
export const updateProductByIdService = async (id, updatedData) => {
    const product = await productsModel.getProductByIdModel(id);
    // Si el producto no existe, lanzamos un error
    if (!product) throw new Error(`No se puede actualizar: Producto con ID ${id} no existe`);

    // Validaciones de datos para la actualización
    if (updatedData.precio !== undefined) {
        const precioNum = Number(updatedData.precio);
        if (isNaN(precioNum) || precioNum <= 0) {
            throw new Error("El precio debe ser un número mayor a 0");
        }
        updatedData.precio = precioNum;
    }
    
    if (updatedData.stock !== undefined) {
        const stockNum = Number(updatedData.stock);
        if (isNaN(stockNum) || stockNum < 0) {
            throw new Error("El stock no puede ser negativo");
        }
        updatedData.stock = stockNum;
    }

    return await productsModel.updateProductByIdModel(id, updatedData);
};

// Método para obtener productos filtrados por categoría y precio
export const getProductsByCategoryAndPriceService = async (category, price) => {
    return await productsModel.getProductsByCategoryAndPriceModel(category, price);
};