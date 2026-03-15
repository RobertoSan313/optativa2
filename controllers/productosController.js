// Simulación de base de datos en memoria
let productos = [
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Mouse", precio: 25 }
];

// Obtener todos
export const getProductos = (req, res) => {
    res.status(200).json(productos);
};

// Crear uno nuevo
export const createProducto = (req, res) => {
    const { nombre, precio } = req.body;
    if (!nombre || !precio) {
        return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
    }
    const nuevo = { id: productos.length + 1, nombre, precio };
    productos.push(nuevo);
    res.status(201).json(nuevo);
};

// Actualizar
export const updateProducto = (req, res) => {
    const { id } = req.params;
    const { nombre, precio } = req.body;
    const index = productos.findIndex(p => p.id == id);

    if (index === -1) return res.status(404).json({ mensaje: "No encontrado" });

    productos[index] = { ...productos[index], nombre, precio };
    res.json(productos[index]);
};

// Eliminar
export const deleteProducto = (req, res) => {
    const { id } = req.params;
    productos = productos.filter(p => p.id != id);
    res.status(204).send();
};