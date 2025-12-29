import { restaurants } from '../data.js';
import { store } from '../store.js';

export function RestaurantDetails(params) {
    const id = parseInt(params.id);
    const restaurant = restaurants.find(r => r.id === id);

    if (!restaurant) {
        return '<div class="container" style="padding: 4rem; text-align:center;"><h2>Restaurant not found</h2><a href="#/" class="btn btn-primary" style="margin-top:1rem;">Go Home</a></div>';
    }

    const el = document.createElement('div');
    el.className = 'animate-fade-in';

    // Hero Banner for Restaurant
    const banner = document.createElement('div');
    banner.style.height = '300px';
    banner.style.background = `url('${restaurant.image}') center/cover no-repeat`;
    banner.style.position = 'relative';
    banner.innerHTML = `
        <div style="position: absolute; inset:0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);"></div>
        <div class="container" style="position: absolute; bottom: 0; left: 0; right: 0; padding-bottom: 2rem; color: white;">
            <h1 style="font-size: 3rem; margin-bottom: 0.5rem; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">${restaurant.name}</h1>
            <div style="display: flex; gap: 1rem; align-items: center;">
                <span style="background: white; color: black; padding: 4px 8px; border-radius: 4px; font-weight: bold;">★ ${restaurant.rating}</span>
                <span>${restaurant.tags.join(' • ')}</span>
                <span>${restaurant.time}</span>
            </div>
        </div>
    `;

    // Menu Section
    const content = document.createElement('div');
    content.className = 'container';
    content.style.marginTop = '3rem';

    content.innerHTML = `<h2 style="margin-bottom: 2rem; border-bottom: 1px solid var(--surface-300); padding-bottom: 1rem;">Menu</h2>`;

    const menuGrid = document.createElement('div');
    menuGrid.className = 'menu-section';

    restaurant.menu.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item';
        itemEl.innerHTML = `
            <div class="item-info">
                <h3>${item.name}</h3>
                <p class="item-desc">${item.desc}</p>
                <span class="item-price">$${item.price.toFixed(2)}</span>
            </div>
            <button class="btn-icon add-btn" style="background: var(--surface-200); width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: var(--primary);">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
        `;

        itemEl.querySelector('.add-btn').addEventListener('click', () => {
            store.addToCart({ ...item, restaurantId: restaurant.id });
        });

        menuGrid.appendChild(itemEl);
    });

    content.appendChild(menuGrid);
    el.appendChild(banner);
    el.appendChild(content);

    return el;
}
