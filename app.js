const express = require("express");
const productsRouter = require("./src/routes/products.router");
const cartsRouter = require("./src/routes/carts.router");

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// Ruta base
app.get("/", (req, res) => {
    res.send("Servidor funcionando");
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ status: "error", message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
