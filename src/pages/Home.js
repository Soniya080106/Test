import { restaurants } from '../data.js';
import { Hero } from '../components/Hero.js';
import { RestaurantCard } from '../components/RestaurantCard.js';

export function Home() {
    const el = document.createElement('div');

    // Header section
    el.appendChild(Hero());

    // Restaurants Section
    const section = document.createElement('section');
    section.className = 'container';
    section.innerHTML = `
        <h2 style="font-size: 2rem; margin-bottom: 2rem;">Top Restaurants Near You</h2>
    `;

    const grid = document.createElement('div');
    grid.className = 'restaurant-grid';

    restaurants.forEach(r => {
        grid.appendChild(RestaurantCard(r));
    });

    section.appendChild(grid);
    el.appendChild(section);

    return el;
}
