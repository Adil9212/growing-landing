// Задание 8. Учебный модуль: GET, POST, PUT, PATCH, DELETE
// Сайт его не подключает. Запускается кнопкой на странице api-test.html
import { requestJSON } from './api.js';

const base = 'https://jsonplaceholder.typicode.com/posts';
const headers = { 'Content-Type': 'application/json' };
const post = { title: 'Demo', body: 'Text', userId: 1 };

export async function demo() {
    console.log('GET', await requestJSON(base + '/1'));

    console.log('POST', await requestJSON(base, {
        method: 'POST', headers, body: JSON.stringify(post)
    }));

    console.log('PUT', await requestJSON(base + '/1', {
        method: 'PUT', headers, body: JSON.stringify(post)      // весь объект
    }));

    console.log('PATCH', await requestJSON(base + '/1', {
        method: 'PATCH', headers, body: JSON.stringify({ title: 'New' })   // только одно поле
    }));

    console.log('DELETE', await requestJSON(base + '/1', { method: 'DELETE' }));
}
