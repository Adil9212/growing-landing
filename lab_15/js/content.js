// Задания 4, 6 и 7: загрузка трёх JSON-файлов, состояния и повторная загрузка
import { loadJSON } from './api.js';
import { setProjects } from './projects.js';
import { setServices } from './services.js';
import { setReviews, stopSlider } from './reviews.js';

// три раздела, у каждого свой статус, кнопка и контент
const sections = ['services', 'projects', 'reviews'];
let loading = false;

// type: loading, error, empty или success
function showState(name, type, message = '') {
    const status = document.querySelector('#' + name + '-status');
    const retry = document.querySelector('#' + name + '-retry');
    const content = document.querySelector('#' + name + '-content');

    const texts = {
        loading: 'Загрузка...',
        error: 'Ошибка загрузки: ' + message,
        empty: 'Пока здесь пусто',
        success: ''
    };

    status.textContent = texts[type];
    status.hidden = type === 'success';
    retry.hidden = type !== 'error';
    content.hidden = type !== 'success';     // старые карточки при ошибке скрыты
}

// пустой массив это не ошибка, а отдельное состояние
function showResult(name, data) {
    showState(name, data.length === 0 ? 'empty' : 'success');
}

export async function reload() {
    if (loading) return;                     // запрос уже идёт
    loading = true;

    try {
        sections.forEach((name) => showState(name, 'loading'));

        // Promise.all запускает три запроса сразу, порядок ответов сохраняется
        const [projects, services, reviews] = await Promise.all([
            loadJSON('projects.json'),
            loadJSON('services.json'),
            loadJSON('reviews.json')
        ]);

        setProjects(projects);
        setServices(services);
        setReviews(reviews);

        showResult('projects', projects);
        showResult('services', services);
        showResult('reviews', reviews);
    } catch (err) {
        stopSlider();
        sections.forEach((name) => showState(name, 'error', err.message));
    } finally {
        loading = false;
    }
}

// кнопки «Повторить» подключаются один раз
export function initRetry() {
    sections.forEach((name) => {
        document.querySelector('#' + name + '-retry').addEventListener('click', reload);
    });
}
