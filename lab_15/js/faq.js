// FAQ: открыт может быть только один вопрос

export function initFAQ() {
    const items = document.querySelectorAll('.faq-item');

    items.forEach((item) => {
        const button = item.querySelector('.faq-question');

        button.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // сначала закрываем все
            items.forEach((other) => setOpen(other, false));

            // если вопрос был закрыт, открываем его
            setOpen(item, !isOpen);
        });
    });
}

function setOpen(item, open) {
    const button = item.querySelector('.faq-question');
    item.classList.toggle('active', open);
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('.faq-icon').textContent = open ? '−' : '+';
}
