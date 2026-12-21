// Работа с LocalStorage и SessionStorage (из лабораторной №14)

// если ключа нет или JSON испорчен, возвращаем запасное значение
export function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (err) {
        return fallback;
    }
}

export function saveStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// сколько раз страницу загружали в этой вкладке
export function countVisit() {
    const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
    sessionStorage.setItem('visits', String(visits));
    document.querySelector('#visits').textContent = visits;
}
