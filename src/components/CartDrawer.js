import { store } from '../store.js';

export function CartDrawer() {
    const container = document.getElementById('cart-drawer-container');

    // Create structure once
    const overlay = document.createElement('div');
    overlay.className = 'cart-drawer-overlay';

    const drawer = document.createElement('aside');
    drawer.className = 'cart-drawer';

    container.appendChild(overlay);
    container.appendChild(drawer);

    const close = () => store.setIsCartOpen(false);
    overlay.addEventListener('click', close);

    const render = () => {
        const state = store.getState();

        // Toggle classes
        if (state.isCartOpen) {
            overlay.classList.add('open');
            drawer.classList.add('open');
        } else {
            overlay.classList.remove('open');
            drawer.classList.remove('open');
        }

        // Calculate totals
        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = 2.99;
        const total = state.cart.length > 0 ? subtotal + deliveryFee : 0;

        drawer.innerHTML = `
            <div class="cart-header">
                <h2>Your Order</h2>
                <button class="btn-icon close-btn">✕</button>
            </div>
            
            <div class="cart-items">
                ${state.cart.length === 0
                ? '<p style="text-align:center; color: var(--text-light); margin-top: 2rem;">Your cart is empty.</p>'
                : state.cart.map(item => `
                        <div class="cart-item">
                            <div style="flex:1">
                                <div style="font-weight:600; margin-bottom: 4px;">${item.name}</div>
                                <div style="color: var(--text-light); font-size: 0.9rem;">$${item.price.toFixed(2)}</div>
                            </div>
                            
                            <div style="display:flex; align-items:center; gap: 8px;">
                                <button class="btn-icon qty-btn" data-id="${item.id}" data-delta="-1">-</button>
                                <span style="font-weight:500; min-width: 20px; text-align:center;">${item.quantity}</span>
                                <button class="btn-icon qty-btn" data-id="${item.id}" data-delta="1">+</button>
                            </div>
                        </div>
                    `).join('')}
            </div>
            
            ${state.cart.length > 0 ? `
                <div class="cart-footer">
                    <div class="cart-total-row" style="font-size: 1rem; font-weight: 500;">
                        <span>Subtotal</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                     <div class="cart-total-row" style="font-size: 1rem; font-weight: 500;">
                        <span>Delivery Fee</span>
                        <span>$${deliveryFee.toFixed(2)}</span>
                    </div>
                     <div style="height: 1px; background: var(--surface-200); margin: 1rem 0;"></div>
                    <div class="cart-total-row">
                        <span>Total</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-primary" style="width: 100%;">Checkout</button>
                </div>
            ` : ''}
        `;

        // Event listeners for dynamic content
        drawer.querySelectorAll('.close-btn').forEach(btn => btn.addEventListener('click', close));

        drawer.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                const delta = parseInt(e.target.dataset.delta);
                store.updateQuantity(id, delta);
            });
        });
    };

    store.subscribe(() => render());
    render();
}
