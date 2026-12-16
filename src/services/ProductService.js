import {specialEffect} from "../utils/constants.js";

export class ProductService {
    constructor(productsUrl) {
        this.productsUrl = productsUrl;
        this.products = [];
        this.productsById = new Map();
    }

    async loadProducts() {
        const response = await fetch(this.productsUrl);

        if (!response.ok) {
            throw new Error(`Could not load products from ${this.productsUrl}`);
        }

        this.products = await response.json();
        this.productsById = new Map(
            this.products.map(product => [product.id, product])
        );
    }

    getAllProducts() {
        return this.products;
    }

    getTotalAmountOfProducts() {
        return this.products.length;
    }

    findById(productId) {
        return this.productsById.get(productId) ?? null;
    }

    findByIndex(productId) {
        return this.products[productId] ?? null;
    }

    getProductsById() {
        return this.productsById;
    }

    hydrateCartItems(cartItems) {
        return cartItems
            .map(cartItem => {
                const product = this.findById(cartItem.id);

                if (!product) return null;

                return {
                    ...product,
                    quantity: cartItem.quantity,
                    appliedVoucher: cartItem.appliedVoucher ?? null
                };
            })
            .filter(Boolean);
    }

    isGiftProduct(product) {
        return product?.specialEffect === specialEffect.EASTER_EGG;
    }

    isDiscountCardProduct(product) {
        return product?.specialEffect == specialEffect.DISCOUNT_CARD;
    }

    getRandomProduct(previousProductId = null) {
        const totalAmountOfProducts = this.getTotalAmountOfProducts();
        let product;

        do {
            const index = Math.floor(Math.random() * totalAmountOfProducts);
            product = this.findByIndex(index);
        } while (totalAmountOfProducts > 1 && product.id === previousProductId);

        return product;
    }
}
