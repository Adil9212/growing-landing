// Тёмная тема, сохраняется в localStorage

const themeBtn = document.querySelector('.theme-toggle');

function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeBtn.textContent = dark ? '☀' : '☾';
    themeBtn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    themeBtn.setAttribute('aria-pressed', String(dark));
}

export function initTheme() {
    applyTheme(localStorage.getItem('theme') === 'dark');

    themeBtn.addEventListener('click', () => {
        const dark = !document.body.classList.contains('dark');
        applyTheme(dark);
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
}
