const fs = require("fs").promises;
const path = require("path");

class ProductManager {
    constructor(filePath) {
        this.path = filePath;
    }

    async #readFile() {
        try {
            const data = await fs.readFile(this.path, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            // Si el archivo no existe todavía, devolvemos array vacío
            return [];
        }
    }

    async #writeFile(products) {
        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    }

    async #generateId(products) {
        if (products.length === 0) return 1;
        return Math.max(...products.map(p => p.id)) + 1;
    }

    async getProducts() {
        return await this.#readFile();
    }

    async getProductById(id) {
        const products = await this.#readFile();
        const product = products.find(p => p.id === id);
        if (!product) throw new Error(`Producto con id ${id} no encontrado`);
        return product;
    }

    async addProduct({ title, description, code, price, status = true, stock, category, thumbnails = [] }) {
        if (!title || !description || !code || price === undefined || stock === undefined || !category) {
            throw new Error("Faltan campos obligatorios: title, description, code, price, stock, category");
        }

        const products = await this.#readFile();

        if (products.some(p => p.code === code)) {
            throw new Error(`Ya existe un producto con el código "${code}"`);
        }

        const newProduct = {
            id: await this.#generateId(products),
            title,
            description,
            code,
            price,
            status,
            stock,
            category,
            thumbnails,
        };

        products.push(newProduct);
        await this.#writeFile(products);
        return newProduct;
    }

    async updateProduct(id, updates) {
        const products = await this.#readFile();
        const index = products.findIndex(p => p.id === id);

        if (index === -1) throw new Error(`Producto con id ${id} no encontrado`);

        // El id nunca se modifica
        const { id: _ignored, ...safeUpdates } = updates;
        products[index] = { ...products[index], ...safeUpdates };

        await this.#writeFile(products);
        return products[index];
    }

    async deleteProduct(id) {
        const products = await this.#readFile();
        const index = products.findIndex(p => p.id === id);

        if (index === -1) throw new Error(`Producto con id ${id} no encontrado`);

        const [deleted] = products.splice(index, 1);
        await this.#writeFile(products);
        return deleted;
    }
}

module.exports = ProductManager;
