// notFoundMiddleware.js
// Middleware que capture las rutas no encontradas y devuelva una respuesta 404.
export default (req, res, next) => {
    res.status(404).send(`Error 404 - La ruta ${req.url} no existe`);
};
