// Услуги. Данные приходят из data/services.json
import { chooseService } from './form.js';

const container = document.querySelector('#services-list');

// Задание 5: получаем массив и рисуем его
export function setServices(services) {
    container.replaceChildren();          // очищаем, чтобы не было дублей

    services.forEach((service, index) => {
        container.appendChild(createServiceCard(service, index));
    });
}

function createServiceCard(service, index) {
    const card = document.createElement('article');
    card.classList.add('service-card');

    const icon = createElement('span', 'service-icon', service.icon);
    const number = createElement('span', 'card-number', String(index + 1).padStart(2, '0'));
    const title = createElement('h3', '', service.title);
    const text = createElement('p', '', service.description);
    const arrow = createElement('span', 'card-arrow', '↗');

    // кнопка «Заказать» выбирает услугу в форме
    const button = createElement('button', 'order-button', 'Заказать');
    button.type = 'button';
    button.addEventListener('click', () => chooseService(service.value));

    card.append(icon, number, title, text, arrow, button);
    return card;
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.classList.add(className);
    element.textContent = text;
    return element;
}
