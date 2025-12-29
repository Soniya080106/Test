export class Router {
    constructor(routes) {
        this.routes = routes;
        this.root = document.getElementById('main-content');
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute(); // Initial load
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';

        // Simple regex matching for routes with params
        for (const path in this.routes) {
            const keys = [];
            const pattern = path.replace(/:(\w+)/g, (_, key) => {
                keys.push(key);
                return '([^/]+)';
            });

            const regex = new RegExp(`^${pattern}$`);
            const match = hash.match(regex);

            if (match) {
                const params = keys.reduce((acc, key, index) => {
                    acc[key] = match[index + 1];
                    return acc;
                }, {});

                this.render(this.routes[path], params);
                return;
            }
        }

        // 404 Fallback to home
        this.render(this.routes['/'] || (() => '<h1>404 Not Found</h1>'));
    }

    async render(componentFn, params = {}) {
        this.root.innerHTML = ''; // Clear current content
        const content = await componentFn(params);
        if (typeof content === 'string') {
            this.root.innerHTML = content;
        } else if (content instanceof HTMLElement) {
            this.root.appendChild(content);
        }
    }
}
