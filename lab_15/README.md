# Лабораторная работа №15. Fetch API, ES Modules и GitHub Pages

Данные сайта переехали в JSON-файлы, появился раздел Blog, а JavaScript разделён на модули.

**Технологии:** HTML, CSS, JavaScript, Fetch API, ES Modules, JSON, JSONPlaceholder, GitHub Pages

## Что сделано

- Проекты, услуги и отзывы загружаются из `data/*.json`
- Состояния: загрузка, ошибка, пусто, успех и кнопка «Повторить»
- Blog: публикации и авторы из JSONPlaceholder, поиск, фильтр по автору, «Показать ещё», комментарии
- Все функции прошлых лабораторных: тема, FAQ, слайдер, фильтры, избранное, черновик, форма

![Раздел Blog](../screenshots/lab_15.png)

## Запуск

Откройте `index.html` из этой папки через Live Server. Двойным кликом (`file://`) модули и JSON не загрузятся.

Страница `api-test.html` выполняет GET, POST, PUT, PATCH и DELETE, ответы видны в Console.

Публичная ссылка: https://adil9212.github.io/growing-landing/lab_15/

## Структура

```text
lab_15/
├── index.html, about.html, api-test.html
├── css/styles.css
├── data/      projects.json, services.json, reviews.json
├── images/
└── js/
    ├── main.js        точка входа
    ├── api.js         запросы fetch
    ├── content.js     загрузка JSON, состояния, Retry
    ├── projects.js, services.js, reviews.js, blog.js
    ├── theme.js, faq.js, form.js, storage.js, profile.js
    ├── demo-api.js    HTTP-методы
    └── about.js       страница «Обо мне»
```

Форма учебная: сервера нет, данные никуда не отправляются.

---
[← Лаба 14](../lab_14/) · [Все лабораторные](../README.md)
