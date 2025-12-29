export function RestaurantCard(restaurant) {
    const el = document.createElement('a');
    el.href = `#/restaurant/${restaurant.id}`;
    el.className = 'restaurant-card animate-fade-in';

    el.innerHTML = `
        <div class="card-image" style="background-image: url('${restaurant.image}')"></div>
        <div class="card-content">
            <div class="card-header">
                <h3 class="restaurant-name">${restaurant.name}</h3>
                <span class="rating-badge">
                   ★ ${restaurant.rating}
                </span>
            </div>
            <p class="restaurant-tags">${restaurant.tags.join(' • ')}</p>
            <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-muted); display: flex; gap: 1rem;">
                <span>🕒 ${restaurant.time}</span>
                <span>🛵 $0.00 Delivery</span>
            </div>
        </div>
    `;
    return el;
}
