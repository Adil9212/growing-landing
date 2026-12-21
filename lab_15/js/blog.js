// Задания 9 и 10: Blog из JSONPlaceholder
import { requestJSON } from './api.js';

const base = 'https://jsonplaceholder.typicode.com';

let posts = [];
let users = [];
let limit = 6;
let loading = false;

const list = document.querySelector('#blog-list');
const search = document.querySelector('#blog-search');
const authorSelect = document.querySelector('#blog-author');
const statusText = document.querySelector('#blog-status');
const retryBtn = document.querySelector('#blog-retry');
const moreBtn = document.querySelector('#blog-more');

function showStatus(message) {
    statusText.textContent = message;
    statusText.hidden = message === '';
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    showStatus('Загрузка...');
    retryBtn.hidden = true;
    moreBtn.hidden = true;
    list.replaceChildren();

    try {
        // публикации и авторы загружаются одновременно
        [posts, users] = await Promise.all([
            requestJSON(base + '/posts'),
            requestJSON(base + '/users')
        ]);
        fillAuthors();
        limit = 6;
        renderBlog();
    } catch (err) {
        showStatus('Ошибка загрузки: ' + err.message);
        retryBtn.hidden = false;
    } finally {
        loading = false;
    }
}

// список авторов в select
function fillAuthors() {
    authorSelect.replaceChildren(createOption('all', 'Все авторы'));
    users.forEach((user) => {
        authorSelect.appendChild(createOption(user.id, user.name));
    });
}

function createOption(value, text) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    return option;
}

// поиск по заголовку и фильтр по автору работают вместе
function filterPosts() {
    const query = search.value.trim().toLowerCase();
    const authorId = authorSelect.value;

    return posts.filter((post) =>
        post.title.toLowerCase().includes(query) &&
        (authorId === 'all' || post.userId === Number(authorId))
    );
}

function renderBlog() {
    const filtered = filterPosts();

    list.replaceChildren();
    filtered.slice(0, limit).forEach((post) => {
        // автор: пользователь, у которого id равен userId публикации
        const author = users.find((user) => user.id === post.userId);
        list.appendChild(createBlogCard(post, author));
    });

    moreBtn.hidden = limit >= filtered.length;
    showStatus(filtered.length === 0 ? 'Публикации не найдены' : '');
}

function createBlogCard(post, author) {
    const card = document.createElement('article');
    card.classList.add('blog-card');

    const title = document.createElement('h3');
    title.textContent = post.title;

    const body = document.createElement('p');
    body.textContent = post.body;

    const authorRow = document.createElement('p');
    authorRow.classList.add('blog-author');
    const avatar = document.createElement('span');
    avatar.classList.add('blog-avatar');
    avatar.textContent = author?.name[0] ?? '?';
    const name = document.createElement('span');
    name.textContent = author?.name ?? 'Неизвестный автор';
    authorRow.append(avatar, name);

    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('filter-button');
    button.textContent = 'Читать подробнее';

    const comments = document.createElement('div');
    comments.classList.add('comments');
    comments.hidden = true;

    button.addEventListener('click', () => toggleComments(post.id, button, comments));

    card.append(title, body, authorRow, button, comments);
    return card;
}

async function toggleComments(postId, button, box) {
    // комментарии уже загружены: просто показываем или скрываем
    if (box.dataset.loaded === 'yes') {
        box.hidden = !box.hidden;
        button.textContent = box.hidden ? 'Читать подробнее' : 'Скрыть';
        return;
    }

    button.disabled = true;              // второй клик не запустит такой же запрос
    box.hidden = false;
    box.textContent = 'Загрузка...';

    try {
        const comments = await requestJSON(base + '/posts/' + postId + '/comments');
        box.replaceChildren();

        if (comments.length === 0) {
            box.textContent = 'Комментариев нет';
        }

        comments.forEach((comment) => {
            const name = document.createElement('strong');
            name.textContent = comment.name;
            const text = document.createElement('p');
            text.textContent = comment.body;
            box.append(name, text);
        });

        box.dataset.loaded = 'yes';
        button.textContent = 'Скрыть';
    } catch (err) {
        // ошибка только в этой карточке, весь Blog остаётся на странице
        box.textContent = 'Ошибка загрузки комментариев: ' + err.message;
        button.textContent = 'Повторить';
    } finally {
        button.disabled = false;
    }
}

export function initBlog() {
    search.addEventListener('input', () => {
        limit = 6;
        if (posts.length > 0) renderBlog();
    });

    authorSelect.addEventListener('change', () => {
        limit = 6;
        if (posts.length > 0) renderBlog();
    });

    moreBtn.addEventListener('click', () => {
        limit += 6;
        renderBlog();
    });

    retryBtn.addEventListener('click', loadBlog);
}
