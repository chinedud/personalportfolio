document.addEventListener('DOMContentLoaded', function() {

    // Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    function setTheme(isDark) {
        if (isDark) {
            html.classList.add('dark');
            themeToggle.innerHTML = '<i class="fas fa-sun text-xl"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            html.classList.remove('dark');
            themeToggle.innerHTML = '<i class="fas fa-moon text-xl"></i>';
            localStorage.setItem('theme', 'light');
        }
    }

    // Load saved preference
    if (localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        setTheme(true);
    } else {
        setTheme(false);
    }

    themeToggle.addEventListener('click', () => {
        setTheme(!html.classList.contains('dark'));
    });

    // Mobile Menu, Smooth Scroll, Form handling (same as before)
    // ... [Keep the rest of your previous script.js code here]

    console.log('%c✅ Portfolio Loaded with Dark Mode!', 'color: #14b8a6; font-weight: bold;');
});