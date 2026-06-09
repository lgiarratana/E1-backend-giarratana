const { Router } = require("express");
const CartManager = require("../managers/CartManager");
const ProductManager = require("../managers/ProductManager");
const path = require("path");

const router = Router();
const cartManager = new CartManager(path.join(__dirname, "../../data/carts.json"));
const productManager = new ProductManager(path.join(__dirname, "../../data/products.json"));

// POST /api/carts/ — crear carrito
router.post("/", async (req, res) => {
    try {
        const cart = await cartManager.createCart();
        res.status(201).json({ status: "success", payload: cart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

// GET /api/carts/:cid — listar productos del carrito
router.get("/:cid", async (req, res) => {
    try {
        const id = parseInt(req.params.cid);
        const cart = await cartManager.getCartById(id);
        res.json({ status: "success", payload: cart.products });
    } catch (error) {
        res.status(404).json({ status: "error", message: error.message });
    }
});

// POST /api/carts/:cid/product/:pid — agregar producto al carrito
router.post("/:cid/product/:pid", async (req, res) => {
    try {
        const cartId = parseInt(req.params.cid);
        const productId = parseInt(req.params.pid);

        // Verificamos que el producto exista antes de agregarlo
        await productManager.getProductById(productId);

        const cart = await cartManager.addProductToCart(cartId, productId);
        res.json({ status: "success", payload: cart });
    } catch (error) {
        res.status(404).json({ status: "error", message: error.message });
    }
});

module.exports = router;
