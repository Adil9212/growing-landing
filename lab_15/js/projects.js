// Портфолио: поиск, фильтры, сортировка, избранное, «Показать ещё»
import { readStorage, saveStorage } from './storage.js';

// единственный массив проектов на весь сайт, его заполняет setProjects()
let projects = [];

let category = 'all';
let technology = 'all';
let sortBy = 'default';
let query = '';
let limit = 4;
let favorites = readStorage('favorites', []);
let onlyFavorites = false;

const categoryNames = {
    landing: 'Лендинг',
    shop: 'Магазин',
    app: 'Приложение'
};

const projectsList = document.querySelector('#projects-list');
const countText = document.querySelector('#count');
const emptyState = document.querySelector('#empty-state');
const showMoreBtn = document.querySelector('#show-more');
const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.querySelector('#tech');
const sortSelect = document.querySelector('#sort');
const searchInput = document.querySelector('#project-search');
const favoritesBtn = document.querySelector('#favorites-toggle');
const favoritesCount = document.querySelector('#favorites-count');

// Задание 5: получаем массив из JSON
export function setProjects(data) {
    projects = data;
    limit = 4;
    updateProjects();
}

function createProjectCard(project) {
    const card = document.createElement('article');
    card.classList.add('project-card');

    const image = document.createElement('img');
    image.classList.add('project-image');
    image.src = project.image;
    image.alt = 'Обложка проекта ' + project.title;

    const body = document.createElement('div');
    body.classList.add('project-body');

    const title = document.createElement('h3');
    title.textContent = project.title;

    const description = document.createElement('p');
    description.classList.add('project-description');
    description.textContent = project.description;

    const tags = document.createElement('div');
    tags.classList.add('project-tags');
    project.technologies.forEach((tech) => {
        const tag = document.createElement('span');
        tag.classList.add('project-tag');
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const info = document.createElement('div');
    info.classList.add('project-info');

    const rating = document.createElement('span');
    rating.classList.add('project-rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    rating.setAttribute('aria-label', 'Рейтинг ' + project.rating + ' из 5');

    const year = document.createElement('span');
    year.textContent = categoryNames[project.category] + ' • ' + project.year;

    info.append(rating, year);
    body.append(title, description, tags, info);

    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.classList.add('favorite-button');
    heart.textContent = isFavorite ? '♥' : '♡';
    heart.setAttribute('aria-pressed', String(isFavorite));
    heart.setAttribute('aria-label', 'Избранное');
    heart.addEventListener('click', () => toggleFavorite(project.id));

    card.append(image, body, heart);
    return card;
}

// поиск, категория, технология, избранное и сортировка по очереди
function getResult() {
    const text = query.trim().toLowerCase();

    const result = projects.filter((project) => {
        const bySearch =
            project.title.toLowerCase().includes(text) ||
            project.description.toLowerCase().includes(text) ||
            project.technologies.some((tech) => tech.toLowerCase().includes(text));
        const byCategory = category === 'all' || project.category === category;
        const byTech = technology === 'all' || project.technologies.includes(technology);
        const byFavorite = !onlyFavorites || favorites.includes(project.id);

        return bySearch && byCategory && byTech && byFavorite;
    });

    // filter вернул новый массив, поэтому sort не меняет исходный projects
    if (sortBy === 'name-asc') result.sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'name-desc') result.sort((a, b) => b.title.localeCompare(a.title));
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'year') result.sort((a, b) => b.year - a.year);

    return result;
}

function updateProjects() {
    const result = getResult();

    projectsList.replaceChildren();
    result.slice(0, limit).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });

    countText.textContent = 'Найдено: ' + result.length + ' из ' + projects.length +
        ' • Показано: ' + Math.min(result.length, limit);
    emptyState.classList.toggle('hidden', result.length > 0);
    showMoreBtn.classList.toggle('hidden', limit >= result.length);
    favoritesCount.textContent = favorites.length;
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    saveStorage('favorites', favorites);
    updateProjects();
}

// лимит сбрасывается при любом новом фильтре
function resetAndUpdate() {
    limit = 4;
    updateProjects();
}

function saveFilters() {
    saveStorage('filters', { category, technology, sortBy });
}

function markCategory() {
    categoryButtons.forEach((button) => {
        button.classList.toggle('active', button.dataset.category === category);
    });
}

// debounce: функция сработает через 300 мс после последней буквы
function debounce(fn, delay = 300) {
    let timerId;
    return () => {
        clearTimeout(timerId);
        timerId = setTimeout(fn, delay);
    };
}

// восстанавливаем фильтры и вешаем обработчики. Вызывается один раз, до первого рендера
export function initProjects() {
    const saved = readStorage('filters', {});
    category = saved.category ?? category;
    technology = saved.technology ?? technology;
    sortBy = saved.sortBy ?? sortBy;

    techSelect.value = technology;
    sortSelect.value = sortBy;
    markCategory();

    categoryButtons.forEach((button) => {
        button.addEventListener('click', () => {
            category = button.dataset.category;
            markCategory();
            saveFilters();
            resetAndUpdate();
        });
    });

    techSelect.addEventListener('change', () => {
        technology = techSelect.value;
        saveFilters();
        resetAndUpdate();
    });

    sortSelect.addEventListener('change', () => {
        sortBy = sortSelect.value;
        saveFilters();
        resetAndUpdate();
    });

    const delayedUpdate = debounce(resetAndUpdate);
    searchInput.addEventListener('input', () => {
        query = searchInput.value;
        delayedUpdate();
    });

    document.querySelector('#clear-search').addEventListener('click', () => {
        searchInput.value = '';
        query = '';
        resetAndUpdate();
    });

    favoritesBtn.addEventListener('click', () => {
        onlyFavorites = !onlyFavorites;
        favoritesBtn.classList.toggle('active', onlyFavorites);
        favoritesBtn.setAttribute('aria-pressed', String(onlyFavorites));
        resetAndUpdate();
    });

    showMoreBtn.addEventListener('click', () => {
        limit += 4;
        updateProjects();
    });
}
