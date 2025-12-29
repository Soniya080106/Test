export function Hero() {
    const el = document.createElement('section');
    el.className = 'hero animate-fade-in';
    el.innerHTML = `
        <h1 class="hero-title">Delicious food,<br>delivered to you.</h1>
        <p class="hero-subtitle">Order from the best local restaurants with easy, on-demand delivery.</p>
        
        <div style="margin-top: 2rem;">
            <div style="display: inline-flex; background: white; padding: 6px; border-radius: 99px; box-shadow: var(--shadow-md); width: 100%; max-width: 400px;">
                <input type="text" placeholder="Enter your delivery address..." style="border: none; flex: 1; padding: 0 1rem; outline: none; border-radius: 99px;">
                <button class="btn btn-primary">Find Food</button>
            </div>
        </div>
    `;
    return el;
}
