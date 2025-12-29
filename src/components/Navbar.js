import { store } from '../store.js';

export function Navbar() {
    const el = document.createElement('nav');
    el.className = 'navbar container';

    // Initial render
    const render = () => {
        const state = store.getState();
        const cartCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);

        el.innerHTML = `
            <a href="#/" class="nav-brand">Crave.</a>
            
            <button class="btn-icon nav-cart-btn" id="nav-cart-btn" aria-label="Open Cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                ${cartCount > 0 ? `<span class="cart-badge animate-fade-in">${cartCount}</span>` : ''}
            </button>
        `;

        el.querySelector('#nav-cart-btn').addEventListener('click', () => {
            store.setIsCartOpen(true);
        });
    };

    // Subscribe to store updates
    store.subscribe(() => render());

    render();
    return el;
}
