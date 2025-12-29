class Store {
    constructor() {
        this.state = {
            cart: JSON.parse(localStorage.getItem('crave_cart')) || [],
            isCartOpen: false
        };
        this.listeners = new Set();
    }

    getState() {
        return this.state;
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Actions
    addToCart(item) {
        const existing = this.state.cart.find(i => i.id === item.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.state.cart.push({ ...item, quantity: 1 });
        }
        this._persistCart();
        this.setIsCartOpen(true);
        this.notify();
    }

    removeFromCart(itemId) {
        this.state.cart = this.state.cart.filter(i => i.id !== itemId);
        this._persistCart();
        this.notify();
    }

    updateQuantity(itemId, delta) {
        const item = this.state.cart.find(i => i.id === itemId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                this.removeFromCart(itemId);
                return;
            }
        }
        this._persistCart();
        this.notify();
    }

    setIsCartOpen(isOpen) {
        this.state.isCartOpen = isOpen;
        this.notify();
    }

    _persistCart() {
        localStorage.setItem('crave_cart', JSON.stringify(this.state.cart));
    }
}

export const store = new Store();
