const fs = require("fs").promises;

class CartManager {
    constructor(filePath) {
        this.path = filePath;
    }

    async #readFile() {
        try {
            const data = await fs.readFile(this.path, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async #writeFile(carts) {
        await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
    }

    async #generateId(carts) {
        if (carts.length === 0) return 1;
        return Math.max(...carts.map(c => c.id)) + 1;
    }

    async createCart() {
        const carts = await this.#readFile();
        const newCart = {
            id: await this.#generateId(carts),
            products: [],
        };
        carts.push(newCart);
        await this.#writeFile(carts);
        return newCart;
    }

    async getCartById(id) {
        const carts = await this.#readFile();
        const cart = carts.find(c => c.id === id);
        if (!cart) throw new Error(`Carrito con id ${id} no encontrado`);
        return cart;
    }

    async addProductToCart(cartId, productId) {
        const carts = await this.#readFile();
        const cartIndex = carts.findIndex(c => c.id === cartId);

        if (cartIndex === -1) throw new Error(`Carrito con id ${cartId} no encontrado`);

        const cart = carts[cartIndex];
        const existingProduct = cart.products.find(p => p.product === productId);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.products.push({ product: productId, quantity: 1 });
        }

        await this.#writeFile(carts);
        return cart;
    }
}

module.exports = CartManager;
