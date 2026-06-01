// Theme switcher
function setTheme(mode) {
    const html = document.documentElement;
    if (mode === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        html.setAttribute('data-theme', prefersDark ? 'business' : 'corporate');
    } else {
        html.setAttribute('data-theme', mode);
    }
    localStorage.setItem('portfolio-theme', mode);
}

// Initialize theme on load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'system';
    setTheme(savedTheme);

});

// Add an animation delay to stagger animation delay
document.querySelectorAll('.animate-me').forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
});

// Get system colour theme
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (localStorage.getItem('portfolio-theme') === 'system') {
        setTheme('system');
    }
});