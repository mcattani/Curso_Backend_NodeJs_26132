// products.models.js
/* Un modelo define cómo se estructura la información y cómo se accede a ella. 
En este caso, el modelo de productos se encarga de manejar la información 
relacionada con los productos.*/

import {db} from '../data/data.firebase.js';
import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    deleteDoc,
    updateDoc,
    doc
} from "firebase/firestore";

// Obtenemos una referencia a una colección en FireStore
const productsCollection = collection(db, 'products');

// Método para obtener todos los productos
export async function getAllProductsModel() {
    // Obtenemos todos los productos de la colección
    const querySnapshot = await getDocs(productsCollection);
    const products = [];
    querySnapshot.forEach(doc => {
        products.push({id: doc.id, ...doc.data()});
    });
    return products;
}

// Método para obtener un producto por su ID
export async function getProductByIdModel(id) {
    const productDoc = await getDoc(doc(productsCollection, id));
    if (productDoc.exists()) {
        return { id: productDoc.id, ...productDoc.data() };
    } else {
        return null;
    }
}

// Método para guardar un producto
export async function createProductModel(nombre, categoria, precio, stock) {
    const newProduct = {
        nombre,
        categoria,
        precio,
        stock
    };
    const docRef = await addDoc(productsCollection, newProduct);
    return { id: docRef.id, ...newProduct };
}

// Método para eliminar un producto por su ID
export async function deleteProductByIdModel(id) {
    await deleteDoc(doc(productsCollection, id));
}

// Método para actualizar un producto por su ID
export async function updateProductByIdModel(id, updatedData) {
    const productRef = doc(productsCollection, id);
    const productDoc = await getDoc(productRef);
    
    if (productDoc.exists()) {
        await updateDoc(productRef, updatedData);
        // Devolvemos los datos actualizados combinando lo que ya teníamos con los cambios
        return { id: productDoc.id, ...productDoc.data(), ...updatedData };
    } else {
        return null;
    }
}

// Método para obtener productos filtrados por categoría y precio
export async function getProductsByCategoryAndPriceModel(category, price) {
    const products = await getAllProductsModel();
    return products.filter(product => {
        let match = true;
        if (category !== undefined) {
            match = match && product.categoria === category;
        }
        if (price !== undefined) {
            match = match && product.precio <= price;
        }
        return match;
    });
}