// Задание 3. Все запросы сайта идут через эти две функции

// fetch сам не считает 404 ошибкой, поэтому проверяем response.ok
export async function requestJSON(url, options) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error('HTTP ' + response.status);
    }

    return response.json();      // превращает JSON из ответа в объект или массив
}

// путь считается от index.html, а не от этого файла
export function loadJSON(file) {
    return requestJSON('./data/' + file);
}
