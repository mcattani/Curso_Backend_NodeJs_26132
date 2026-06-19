// loggerMiddleware.js
// Middleware para debug
export default (req, res, next) => {
    console.log(`Datos recibidos: ${req.method} ${req.url}`);
    next();
};
