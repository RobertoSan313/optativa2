import express from 'express';
import { getProductos, createProducto, updateProducto, deleteProducto } from './controllers/productosController.js';

const app = express();
app.use(express.json()); // Para entender JSON

// Endpoints (Rutas)
app.get('/productos', getProductos);
app.post('/productos', createProducto);
app.put('/productos/:id', updateProducto);
app.delete('/productos/:id', deleteProducto);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 API lista en http://localhost:${PORT}`);
});