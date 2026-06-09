# E-Commerce API — Primera Entrega

API REST para gestión de productos y carritos de compra, desarrollada con Node.js y Express.

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Producción
npm start

# Desarrollo (con nodemon)
npm run dev
```

El servidor escucha en `http://localhost:8080`.

---

## Endpoints

### Productos — `/api/products`

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Lista todos los productos |
| GET | `/api/products/:pid` | Obtiene un producto por ID |
| POST | `/api/products` | Crea un nuevo producto |
| PUT | `/api/products/:pid` | Actualiza un producto por ID |
| DELETE | `/api/products/:pid` | Elimina un producto por ID |

**Body para POST/PUT:**
```json
{
  "title": "Teclado mecánico",
  "description": "Teclado con switches Cherry MX",
  "code": "KB001",
  "price": 150,
  "stock": 10,
  "category": "periféricos",
  "status": true,
  "thumbnails": []
}
```

---

### Carritos — `/api/carts`

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/carts` | Crea un nuevo carrito |
| GET | `/api/carts/:cid` | Lista los productos del carrito |
| POST | `/api/carts/:cid/product/:pid` | Agrega un producto al carrito (o incrementa quantity) |

---

## Persistencia

La información se guarda en archivos JSON dentro de la carpeta `data/`:
- `data/products.json`
- `data/carts.json`

Los archivos se crean automáticamente al iniciar la aplicación.
