import { Router } from './router.js';
import { Navbar } from './components/Navbar.js';
import { CartDrawer } from './components/CartDrawer.js';
import { Home } from './pages/Home.js';
import { RestaurantDetails } from './pages/RestaurantDetails.js';

document.addEventListener('DOMContentLoaded', () => {
    // Mount Global Components
    document.getElementById('navbar-container').appendChild(Navbar());
    CartDrawer(); // Mounts itself to specific container

    // Initialize Router
    const routes = {
        '/': Home,
        '/restaurant/:id': RestaurantDetails
    };

    new Router(routes);
});
