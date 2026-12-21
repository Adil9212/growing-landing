// Growing Landing — лабораторная работа №8
// Объекты в JavaScript


// ===== Задание 1. Исходные блоки =====
// В index.html нашёл: .hero, #about, #statistics, #contact
// Свойства объекта developer, которые будут нужны:
// name, position, age, projectCount, monthsLearning, isAvailable


// ===== Задание 2. Создаём объект developer =====

const developer = {
    name: 'Адиль',
    position: 'Начинающий веб-разработчик',
    age: 18,
    projectCount: 8,
    monthsLearning: 0,
    isAvailable: true
};



console.log('Имя: ' + developer.name);
console.log('Профессия: ' + developer.position);


// ===== Задание 3. Проверяем типы =====

console.log('typeof name: ' + typeof developer.name);                     // string
console.log('typeof age: ' + typeof developer.age);                       // number
console.log('typeof projectCount: ' + typeof developer.projectCount);     // number
console.log('typeof isAvailable: ' + typeof developer.isAvailable);       // boolean
// Тип зависит от значения: имя записано в кавычках — это string,
// 18 и 8 — числа без кавычек, true — значение boolean.


// ===== Задание 4. Вложенный объект contacts =====

developer.contacts = {
    email: 'student@example.com',
    phone: '+996700000000',
    city: 'Бишкек'
};

console.log('Email: ' + developer.contacts.email);
console.log('Телефон: ' + developer.contacts.phone);
console.log('Город: ' + developer.contacts.city);


// ===== Задание 5. Квадратные скобки =====

console.log(developer['name']);
console.log(developer['contacts']['city']);
// developer["name"] — в скобках текст, это то же самое, что developer.name.
// developer[name] — тут name без кавычек, это уже переменная. Такой
// переменной у меня нет, поэтому ключ не найдётся и будет undefined.


// ===== Задание 6. Меняем свойства =====

console.log('Прежняя профессия: ' + developer.position);

developer['position'] = 'JavaScript Developer';
developer['projectCount'] += 1;      // было 8, стало 9
developer['monthsLearning'] += 2;    // было 0, стало 2

console.log('Новая профессия: ' + developer['position']);
console.log('Проектов: ' + developer['projectCount']);
console.log('Месяцев обучения: ' + developer['monthsLearning']);


// ===== Задание 7. Добавляем свойства =====

developer.status = 'Учусь и работаю';
developer.contacts['telegram'] = '@student';

console.log('Статус: ' + developer.status);
console.log('Telegram: ' + developer.contacts['telegram']);


// ===== Задание 8. Оператор in =====

console.log('"name" in developer: ' + ('name' in developer));                    // true
console.log('"portfolioUrl" in developer: ' + ('portfolioUrl' in developer));    // false
console.log('"contacts" in developer: ' + ('contacts' in developer));            // true
console.log('"email" in developer.contacts: ' + ('email' in developer.contacts)); // true
// email лежит не в самом developer, а внутри вложенного объекта contacts.
// Поэтому "email" in developer даст false, а "email" in developer.contacts — true.


// ===== Задание 9. undefined и null =====

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log('"middleName" in developer: ' + ('middleName' in developer));          // true
console.log('middleName === undefined: ' + (developer.middleName === undefined));  // true
console.log('"telegram" in contacts: ' + ('telegram' in developer.contacts));      // true
console.log('telegram === null: ' + (developer.contacts.telegram === null));       // true
// Ключи на месте, просто значения «ничего» (undefined) и «пусто» (null).


// ===== Задание 10. delete =====

developer.tempNote = 'временная заметка';
delete developer.tempNote;

console.log('"tempNote" in developer: ' + ('tempNote' in developer));   // false
console.log('developer.tempNote: ' + developer.tempNote);               // undefined
// После delete ключа в объекте больше нет вообще. А при null ключ
// остаётся, только в нём лежит значение «пусто».


// ===== Задание 11. Имя в .hero =====

document.querySelector('#developer-name').textContent = 'Привет! Я ' + developer.name + ' 👋';


// ===== Задание 12. Профессия в .hero =====

document.querySelector('#developer-position').textContent = developer.position;


// ===== Задание 13. Город и email в #about =====

document.querySelector('#developer-city').textContent = 'Город: ' + developer.contacts.city;
document.querySelector('#developer-email').textContent = 'Email: ' + developer.contacts.email;


// ===== Задание 14. Статистика #statistics =====

document.querySelector('#stat-projects').textContent = developer.projectCount;
document.querySelector('#stat-experience').textContent = developer.monthsLearning;
// #stat-skills не трогаю, он остаётся как был


// ===== Задание 15. Статус =====

if (developer.isAvailable === true) {
    document.querySelector('#developer-availability').textContent = 'Открыт к новым проектам';
} else {
    document.querySelector('#developer-availability').textContent = 'Сейчас не принимаю проекты';
}

console.log(developer);


// =====================================================
// Лабораторная №9. Массивы, циклы и карточки
// =====================================================


// ===== Задание 1. Анализ Growing Landing =====
// Объект developer из лабы 8 сохранён выше, ничего из него не удалял.
// Уже выводится через JS: приветствие и профессия в .hero, город, email
// и статус в #about, два числа в #statistics.
// Пока статично: пилюли HTML/CSS/JavaScript, третья карточка статистики,
// FAQ и отзывы. Карточки в #services-list станут динамическими в заданиях 11–14.


// ===== Задание 2. Массив навыков =====

developer.skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'];
console.log(developer.skills);


// ===== Задание 3. Индексы =====

console.log('Первый: ' + developer.skills[0]);                                   // HTML
console.log('Третий: ' + developer.skills[2]);                                   // JavaScript
console.log('Последний: ' + developer.skills[developer.skills.length - 1]);      // Figma
// Индексы идут с нуля, поэтому третий элемент имеет индекс 2


// ===== Задание 4. Меняем элемент =====

const oldSkill = developer.skills[2];
developer.skills[2] = 'TypeScript';
console.log('Было: ' + oldSkill + ', стало: ' + developer.skills[2]);
// const запрещает только заново присвоить сам developer.
// Менять то, что внутри объекта и массива, можно.
developer.skills[2] = 'JavaScript';   // возвращаю как было


// ===== Задание 5. length и статистика =====

document.querySelector('#skills-count').textContent = developer.skills.length;
document.querySelector('#stat-skills').textContent = developer.skills.length;   // третья карточка статистики


// ===== Задание 6. push() =====

developer.skills.push('React');
console.log('Длина после push: ' + developer.skills.length);                      // 6
console.log('Добавили: ' + developer.skills[developer.skills.length - 1]);        // React
// push возвращает новую длину массива, а не добавленный элемент.


// ===== Задание 7. pop() =====

const removedSkill = developer.skills.pop();
console.log('Удалили: ' + removedSkill);                                           // React
console.log('Длина после pop: ' + developer.skills.length);                        // 5
document.querySelector('#skills-count').textContent = developer.skills.length;
document.querySelector('#stat-skills').textContent = developer.skills.length;


// ===== Задание 8. Цикл for =====

for (let i = 0; i < developer.skills.length; i++) {
    console.log(i + ': ' + developer.skills[i]);
}
// Если написать i <= developer.skills.length, цикл сделает лишний круг:
// skills[5] не существует, получится undefined.


// ===== Задание 9. while и for...of =====

let n = 0;                                 // свой счётчик для while
while (n < developer.skills.length) {
    console.log('while: ' + developer.skills[n]);
    n++;                                   // без этой строки цикл не закончится
}

for (const skill of developer.skills) {
    console.log('for...of: ' + skill);
}


// ===== Задание 10. Навыки на странице =====
// Раньше навыки выводил цикл прямо здесь. Теперь это делает функция
// renderSkills(), она написана ниже в лабораторной №10 (задание 12).


// ===== Задание 11. Массив услуг =====

developer.services = [
    { icon: '◈', title: 'Лендинги', description: 'Современные одностраничные сайты с понятной структурой.' },
    { icon: '▦', title: 'Адаптивная вёрстка', description: 'Аккуратные интерфейсы для телефона, планшета и компьютера.' },
    { icon: '⌘', title: 'Интерактивность', description: 'Кнопки, формы и динамические элементы — скоро на JavaScript.' }
];

console.log(developer.services[0].title);     // Лендинги
console.log(developer.services.length);       // 3
// developer.services — это массив, у него нет своего title.
// Заголовок есть у каждого объекта внутри, поэтому services[0].title.


// ===== Задание 12. Контейнер =====
// В index.html у div#services-list удалил три статичных article.
// Сам контейнер и id остались, карточки теперь создаёт JavaScript.


// ===== Задание 14. Четвёртая карточка (push ДО цикла из задания 13) =====

developer.services.push({
    icon: '⚙',
    title: 'Веб-приложения',
    description: 'Разработка интерактивных веб-приложений.'
});
console.log('Услуг в массиве: ' + developer.services.length);   // 4


// ===== Задание 13. Карточки услуг через цикл =====
// Цикл с карточками перенесён в функции createServiceCard() и
// renderServices(), см. лабораторную №10 (задания 13 и 14).


// =====================================================
// Лабораторная №10. Функции в JavaScript
// =====================================================


// ===== Задание 1. Function Declaration: sayHello() =====

function sayHello() {
    console.log('Привет, Growing Landing!');
}
    
sayHello();
sayHello();
// Функцию объявили один раз, а вызвали два раза — в консоли два сообщения.


// ===== Задание 2. Параметр и аргумент: greet(name) =====

function greet(name) {
    console.log('Привет, ' + name + '!');
}

greet('Айбек');
greet('Алина');
// name — параметр (имя в объявлении функции).
// 'Айбек' и 'Алина' — аргументы (значения, которые передаём при вызове).


// ===== Задание 3. Несколько параметров: calculateTotal() =====

function calculateTotal(price, quantity) {
    const total = price * quantity;
    return total;
}

console.log(calculateTotal(500,3))




// ===== Задание 4. Возврат значения: calculateDiscount() =====

function calculateDiscount(price, percent) {
    const totalprice = price - (price * percent / 100);
    return totalprice;
}

const totalprice = calculateDiscount(1000, 15);
console.log(totalprice);                  // 850
// 15% от 1000 это 150, значит цена со скидкой 1000 - 150 = 850.





// ===== Задание 5. console.log() против return =====

function printNumber() {
    console.log(10);          // только выводит, наружу ничего не отдаёт
}

function returnNumber() {
    return 10;                // отдаёт число наружу, ничего не выводит
}

const a = printNumber();      // в консоли появится 10
const b = returnNumber();     // в консоли ничего, число лежит в b

console.log(a);               // undefined
console.log(b);               // 10
// У printNumber нет return, поэтому она возвращает undefined.


// ===== Задание 6. Область видимости: getDeveloperInfo() =====

function getDeveloperInfo() {
    const info = 'Разработчик: ' + developer.name;   // info — локальная
    return info;
}

console.log(getDeveloperInfo());
// console.log(info);    // ReferenceError: info is not defined
// developer объявлен снаружи, функция его видит.
// info объявлена внутри функции, снаружи её не видно.


// ===== Задание 7. Function Expression: getProjectCount =====

const getProjectCount = function () {
    return developer.projectCount;
};

console.log(getProjectCount());
// Вызывать можно только после строки с const, раньше будет ошибка.




// ===== Задание 8. Arrow Function: getExperience =====

const getExperience = () => developer.monthsLearning;

console.log(getExperience());
// Без фигурных скобок return не пишется, значение возвращается само.




// ===== Задание 9. Сравнение трёх способов =====

function first() {
    return 'JavaScript';
}

const second = function () {
    return 'JavaScript';
};

const third = () => 'JavaScript';

console.log(first(), second(), third());
// Function Declaration JS читает до запуска кода (hoisting), поэтому first()
// можно вызвать даже выше строки с объявлением.
// second и third — это обычные const
// . Пока строка с const не выполнилась,
// переменной ещё нет, и вызов раньше даст ошибку.





// ===== Задание 10. showSkills(skills): массив как аргумент =====

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}

showSkills(developer.skills);
// Внутри функции массив называется skills, снаружи — developer.skills.
// Это один и тот же массив.




// ===== Задание 11. createSkillTag(skill): один HTML-элемент =====

function createSkillTag(skill) {
    const span = document.createElement('span');
    span.classList.add('skill');        // класс бейджа из CSS
    span.textContent = skill;
    return span;                        // на страницу не добавляем, только отдаём
}


// ===== Задание 12. renderSkills(skills): вывод навыков =====

function renderSkills(skills) {
    const container = document.querySelector('#skills-list');
    container.replaceChildren();        // очищаем, чтобы не было дублей

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]);
        container.appendChild(tag);
    }
}

renderSkills(developer.skills);


// ===== Задание 13. createServiceCard(service, index) =====

function createServiceCard(service, index) {
    const card = document.createElement('article');
    card.classList.add('service-card');

    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = service.icon;

    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(index + 1).padStart(2, '0');  

    const title = document.createElement('h3');
    title.textContent = service.title;

    const text = document.createElement('p');
    text.textContent = service.description;

    const arrow = document.createElement('span');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(text);
    card.appendChild(arrow);

    return card;
}


// ===== Задание 14. renderServices(services): список карточек =====

function renderServices(services) {
    const container = document.querySelector('#services-list');
    container.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        container.appendChild(card);
    }
}

renderServices(developer.services);


// ===== Задание 15. Добавляем услугу и проверяем проект =====



if (developer.services.length === 3) {
    developer.services.push({
        icon: '⚙',
        title: 'Веб-приложения',
        description: 'Разработка интерактивных веб-приложений.'
    });
}

renderSkills(developer.skills);
renderServices(developer.services);

// Меняю title у первой услуги и вызываю renderServices() ещё раз.
developer.services[0].title = 'Лендинги под ключ';
renderServices(developer.services);

console.log('Карточек на странице: ' + document.querySelector('#services-list').children.length);   // 4
// Старые карточки каждый раз стираются через replaceChildren(),
// поэтому после повторного вызова дублей нет, а стили на месте.


// =====================================================
// Лабораторная №11. События и интерактивность
// =====================================================
// innerHTML не использую: текст меняю через textContent, классы через classList.


// ===== Задание 1. Проверка исходной страницы =====
// В index.html нашёл кнопку .theme-toggle, блок #faq и блок #reviews.


// ===== Задание 2. Находим кнопку темы =====

const themeBtn = document.querySelector('.theme-toggle');
console.log(themeBtn);


// ===== Задания 3–5. Click, смена темы, иконка и aria =====

// Лаба 14, задание 3: тема сохраняется в localStorage
function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeBtn.textContent = dark ? '☀' : '☾';
    themeBtn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    themeBtn.setAttribute('aria-pressed', String(dark));
}

applyTheme(localStorage.getItem('theme') === 'dark');

themeBtn.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});
// Цвета тёмной темы лежат в css/styles.css в правилах body.dark


// ===== Задание 6. Находим все вопросы FAQ =====

const questions = document.querySelectorAll('.faq-question');
console.log('Найдено вопросов: ' + questions.length);      // 3

for (const button of questions) {
    console.log(button.textContent);
}


// ===== Задание 7. HTML FAQ =====
// В index.html у каждой кнопки aria-controls="faq-1" (2, 3),
// у ответа такой же id="faq-1" (2, 3), aria-expanded="false".


// ===== Задания 8–10. Открываем и закрываем ответы =====

const faqItems = document.querySelectorAll('.faq-item');

for (const button of questions) {
    button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const isOpen = item.classList.contains('active');

        // Задание 9. Сначала закрываю все вопросы
        for (const other of faqItems) {
            const otherBtn = other.querySelector('.faq-question');
            other.classList.remove('active');
            otherBtn.setAttribute('aria-expanded', 'false');
            otherBtn.querySelector('.faq-icon').textContent = '+';
        }

        // Задание 10. Если вопрос был закрыт — открываю его.
        // Если был открыт — он остаётся закрытым (повторный клик закрывает).
        if (!isOpen) {
            item.classList.add('active');
            button.setAttribute('aria-expanded', 'true');
            button.querySelector('.faq-icon').textContent = '−';
        }
    });
}


// ===== Задание 11. Массив отзывов =====
// Отзывы учебные (вымышленные), не настоящие.

const reviews = [
    { text: 'Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!', author: 'Алина М.', rating: 5 },
    { text: 'Понравилось, что сайт работает и на телефоне. Тёмная тема — удобно.', author: 'Тимур К.', rating: 4 },
    { text: 'Хорошо видно, как проект растёт от лабы к лабе. Так держать!', author: 'Айгерим Т.', rating: 5 }
];

let currentIndex = 0;
console.log(reviews[currentIndex]);


// ===== Задание 12. Функция renderSlide() =====

const reviewText = document.querySelector('#review-text');
const reviewAuthor = document.querySelector('#review-author');
const reviewAvatar = document.querySelector('.review-avatar');
const reviewStars = document.querySelector('.review-stars');
const reviewCounter = document.querySelector('#review-counter');

// Лаба 14: смена отзыва стала плавной. fillSlide() только подставляет данные,
// а renderSlide() сначала гасит карточку (класс fading), потом меняет текст и показывает снова.
function fillSlide() {
    const review = reviews[currentIndex];

    reviewText.textContent = '«' + review.text + '»';
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.author[0];     // первая буква имени

    reviewStars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    reviewStars.setAttribute('aria-label', 'Оценка ' + review.rating + ' из 5');

    const number = String(currentIndex + 1).padStart(2, '0');
    const total = String(reviews.length).padStart(2, '0');
    reviewCounter.textContent = number + ' / ' + total;     // 01 / 03
}

const reviewCard = document.querySelector('#review-card');
let fadeTimerId = null;

function renderSlide() {
    reviewCard.classList.add('fading');              // плавно гасим карточку (0,3 с в CSS)
    clearTimeout(fadeTimerId);                       // быстрые клики не накладываются
    fadeTimerId = setTimeout(() => {
        fillSlide();                                 // пока карточка не видна, меняем текст
        reviewCard.classList.remove('fading');       // и плавно показываем
    }, 300);
}


// ===== Задание 13. Функция nextSlide() =====

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;     // 0 → 1 → 2 → 0
    console.log('currentIndex = ' + currentIndex);
    renderSlide();
}


// ===== Задание 14. Функция prevSlide() =====

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;   // 0 → 2 → 1 → 0
    console.log('currentIndex = ' + currentIndex);
    renderSlide();
}
// + reviews.length нужен, чтобы с 0 не получить -1.


// ===== Задание 15. Подключение и финальная проверка =====

const prevBtn = document.querySelector('#prev-review');
const nextBtn = document.querySelector('#next-review');

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

fillSlide();                 // первый показ без анимации


// =====================================================
// Лабораторная №12. Методы массивов и динамическое портфолио
// =====================================================
// Всё из лабы 11 (тема, FAQ, слайдер) оставил выше как было.
// innerHTML, поле поиска и rest-параметры не использую.


// ===== Задание 1. Массив проектов =====
// 12 объектов: по 4 лендинга, магазина и приложения.
// React нет ни в одном лендинге, поэтому «Лендинги + React» даст 0 проектов.

const projects = [
    {
        id: 1,
        title: 'Creative Studio',
        description: 'Лендинг для творческой студии с большим первым экраном.',
        category: 'landing',
        technologies: ['HTML', 'CSS'],
        rating: 5,
        year: 2025,
        image: 'images/landing-1.svg'
    },
    {
        id: 2,
        title: 'Digital Space',
        description: 'Одностраничный сайт-портфолио с плавной прокруткой.',
        category: 'landing',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        rating: 4,
        year: 2025,
        image: 'images/landing-2.svg'
    },
    {
        id: 3,
        title: 'Coffee Time',
        description: 'Лендинг кофейни с меню и адресом на карте.',
        category: 'landing',
        technologies: ['HTML', 'CSS'],
        rating: 3,
        year: 2024,
        image: 'images/landing-3.svg'
    },
    {
        id: 4,
        title: 'Travel Kyrgyzstan',
        description: 'Лендинг о путешествиях по Кыргызстану с галереей.',
        category: 'landing',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        rating: 4,
        year: 2026,
        image: 'images/landing-4.svg'
    },
    {
        id: 5,
        title: 'Book Shop',
        description: 'Интернет-магазин книг с каталогом и корзиной.',
        category: 'shop',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        rating: 4,
        year: 2025,
        image: 'images/shop-1.svg'
    },
    {
        id: 6,
        title: 'Sneaker Store',
        description: 'Магазин кроссовок с фильтрами по размеру и цене.',
        category: 'shop',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
        rating: 5,
        year: 2026,
        image: 'images/shop-2.svg'
    },
    {
        id: 7,
        title: 'Flower Market',
        description: 'Витрина цветочного магазина с карточками букетов.',
        category: 'shop',
        technologies: ['HTML', 'CSS'],
        rating: 3,
        year: 2024,
        image: 'images/shop-3.svg'
    },
    {
        id: 8,
        title: 'Tech Gadgets',
        description: 'Магазин гаджетов с одинаковыми карточками товаров.',
        category: 'shop',
        technologies: ['HTML', 'CSS', 'React'],
        rating: 4,
        year: 2026,
        image: 'images/shop-4.svg'
    },
    {
        id: 9,
        title: 'Todo List',
        description: 'Список дел: добавление, отметка и удаление задач.',
        category: 'app',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        rating: 3,
        year: 2025,
        image: 'images/app-1.svg'
    },
    {
        id: 10,
        title: 'Weather App',
        description: 'Приложение с прогнозом погоды по выбранному городу.',
        category: 'app',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
        rating: 5,
        year: 2026,
        image: 'images/app-2.svg'
    },
    {
        id: 11,
        title: 'Budget Tracker',
        description: 'Учёт доходов и расходов с подсчётом баланса.',
        category: 'app',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
        rating: 4,
        year: 2025,
        image: 'images/app-3.svg'
    },
    {
        id: 12,
        title: 'Quiz Game',
        description: 'Викторина с вопросами и подсчётом правильных ответов.',
        category: 'app',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        rating: 2,
        year: 2024,
        image: 'images/app-4.svg'
    }
];

console.log('Проектов в массиве: ' + projects.length);   // 12


// ===== Задание 2. HTML-структура =====
// В index.html (раздел #projects) есть: кнопки .category с data-category,
// select #tech и #sort, счётчик #count, пустой #projects-list,
// блок #empty-state и кнопка #show-more. Карточек в HTML нет, поля поиска нет.


// ===== Задание 3. Адаптивное оформление =====
// Стили в конце css/styles.css: Grid для карточек, Flexbox для категорий
// и тегов, класс active у выбранной категории, класс hidden скрывает элементы,
// на узком экране карточки идут в одну колонку.


// ===== Задание 4. Названия проектов: map() =====

const projectTitles = projects.map((project) => project.title);
console.log(projectTitles);
console.log('Названий: ' + projectTitles.length);        // 12, как и проектов
// map() делает новый массив из строк, а сами объекты в projects не меняет.


// ===== Задание 5. Проект по ID: find() =====

const foundProject = projects.find((project) => project.id === 5);
console.log(foundProject);                               // объект Book Shop

const missingProject = projects.find((project) => project.id === 99);
console.log(missingProject);                             // undefined
// Если проекта с таким id нет, find() возвращает undefined.
// Писать missingProject.title нельзя: у undefined нет свойств,
// будет ошибка TypeError. Сначала надо проверить: if (missingProject) { ... }


// ===== Задание 6. Проверка технологии: some() и includes() =====

const hasReact = projects.some((project) => project.technologies.includes('React'));
const hasVue = projects.some((project) => project.technologies.includes('Vue'));
console.log('Есть React: ' + hasReact);                  // true
console.log('Есть Vue: ' + hasVue);                      // false
// some() возвращает true или false, а не массив.


// ===== Задание 7. Создание карточки: createProjectCard() =====

const categoryNames = {
    landing: 'Лендинг',
    shop: 'Магазин',
    app: 'Приложение'
};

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

    // теги технологий берём из массива technologies
    const tags = document.createElement('div');
    tags.classList.add('project-tags');
    project.technologies.forEach((tech) => {
        const tag = document.createElement('span');
        tag.classList.add('project-tag');
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    // рейтинг и год в одной строке
    const info = document.createElement('div');
    info.classList.add('project-info');

    const rating = document.createElement('span');
    rating.classList.add('project-rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    rating.setAttribute('aria-label', 'Рейтинг ' + project.rating + ' из 5');

    const year = document.createElement('span');
    year.textContent = categoryNames[project.category] + ' • ' + project.year;

    info.appendChild(rating);
    info.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(info);

    card.appendChild(image);
    card.appendChild(body);

    // Лаба 14, задание 7: кнопка «в избранное»
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.classList.add('favorite-button');
    heart.textContent = favorites.includes(project.id) ? '♥' : '♡';
    heart.setAttribute('aria-pressed', String(favorites.includes(project.id)));
    heart.setAttribute('aria-label', 'Избранное');
    heart.addEventListener('click', () => toggleFavorite(project.id));
    card.appendChild(heart);

    return card;      // на страницу не добавляем, это делает renderProjects()
}


// ===== Задание 8. Динамический вывод: renderProjects() =====

const projectsList = document.querySelector('#projects-list');

function renderProjects(projectsToShow, limit = 4) {
    projectsList.textContent = '';                      // очищаем, чтобы не было дублей

    const visibleProjects = projectsToShow.slice(0, limit);   // первые limit штук

    visibleProjects.forEach((project) => {
        const card = createProjectCard(project);
        projectsList.appendChild(card);
    });
}
// slice(0, 4) берёт элементы с индексами 0, 1, 2, 3, конец (4) не входит.


// ===== Задание 9. Категории: filterProjects() =====

function filterProjects(projectsToFilter, category = 'all') {
    if (category === 'all') {
        return projectsToFilter;
    }
    return projectsToFilter.filter((project) => project.category === category);
}


// ===== Задание 10. Технологии: filterByTechnology() =====

function filterByTechnology(projectsToFilter, technology = 'all') {
    if (technology === 'all') {
        return projectsToFilter;
    }
    return projectsToFilter.filter((project) => project.technologies.includes(technology));
}
// includes() сравнивает строку целиком: 'React' найдёт только 'React'.


// ===== Задание 11. Сортировка: sortProjects() =====

function sortProjects(projectsToSort, sortBy = 'default') {
    const copy = [...projectsToSort];     // копия, потому что sort() меняет сам массив

    if (sortBy === 'name-asc') {
        copy.sort((a, b) => a.title.localeCompare(b.title));      // A–Z
    } else if (sortBy === 'name-desc') {
        copy.sort((a, b) => b.title.localeCompare(a.title));      // Z–A
    } else if (sortBy === 'rating') {
        copy.sort((a, b) => b.rating - a.rating);                 // сначала высокий рейтинг
    } else if (sortBy === 'year') {
        copy.sort((a, b) => b.year - a.year);                     // сначала новые
    }
    // для 'default' ничего не делаем, порядок остаётся исходным

    return copy;
}
// Spread делает поверхностную копию: сам массив новый, а объекты внутри те же.
// Поэтому projects остаётся в исходном порядке, а карточки не меняются.


// ===== Задание 12. Счётчик: updateCounter() =====

const countText = document.querySelector('#count');

function updateCounter(count) {
    const shown = Math.min(count, limit);     // показано не больше, чем лимит
    countText.textContent = 'Найдено: ' + count + ' из ' + projects.length + ' • Показано: ' + shown;
}


// ===== Задание 13. Показать ещё =====

let limit = 4;

function showMore() {
    limit += 4;                 // 4 → 8 → 12
    updateProjects();
}


// ===== Задание 14. Empty State =====

const emptyState = document.querySelector('#empty-state');
const showMoreBtn = document.querySelector('#show-more');

function updateEmptyState(projectsToCheck) {
    // сообщение видно только если проектов нет совсем
    emptyState.classList.toggle('hidden', projectsToCheck.length > 0);

    // кнопка скрыта, когда показали всё (и когда проектов 0)
    showMoreBtn.classList.toggle('hidden', limit >= projectsToCheck.length);
}


// ===== Задание 15. Единое состояние и updateProjects() =====

let category = 'all';
let technology = 'all';
let sortBy = 'default';
let query = '';          // лаба 13: текст из поля поиска

// Лаба 14: чтение из localStorage. Если ключа нет или JSON испорчен, берём запасное значение
function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (err) {
        return fallback;
    }
}

// Лаба 14, задания 7 и 8: храним только ID избранных проектов
let favorites = readStorage('favorites', []);
let onlyFavorites = false;
// limit объявлен выше (задание 13)

function updateProjects() {
    // каждый шаг получает результат предыдущего
    let result = searchProjects(projects, query);      // лаба 13: сначала поиск
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);                  // лаба 14
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
    favoritesCount.textContent = favorites.length;     // лаба 14
}

const categoryButtons = document.querySelectorAll('.category');
const techSelect = document.querySelector('#tech');
const sortSelect = document.querySelector('#sort');
const favoritesBtn = document.querySelector('#favorites-toggle');
const favoritesCount = document.querySelector('#favorites-count');

// Категории (задание 9): читаем dataset.category и переключаем active
categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        category = button.dataset.category;
        limit = 4;                                  // при смене фильтра лимит сбрасываем

        categoryButtons.forEach((other) => {
            other.classList.toggle('active', other === button);
        });

        saveFilters();                              // лаба 14
        updateProjects();
    });
});

// Технологии (задание 10)
techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();                                  // лаба 14
    updateProjects();
});

// Сортировка (задание 11): фильтры не сбрасываются, потому что они в переменных
sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();                                  // лаба 14
    updateProjects();
});

// Показать ещё (задание 13)
showMoreBtn.addEventListener('click', showMore);

// Лаба 14, задание 4: сохраняем и восстанавливаем фильтры
function saveFilters() {
    localStorage.setItem('filters', JSON.stringify({ category, technology, sortBy }));
}

const savedFilters = readStorage('filters', {});
category = savedFilters.category ?? category;
technology = savedFilters.technology ?? technology;
sortBy = savedFilters.sortBy ?? sortBy;

// чтобы кнопки и select на странице совпадали с переменными
techSelect.value = technology;
sortSelect.value = sortBy;
categoryButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.category === category);
});

// Лаба 14, задания 7 и 8: избранное
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateProjects();
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((project) => favorites.includes(project.id))
        : items;
}

favoritesBtn.addEventListener('click', () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    favoritesBtn.classList.toggle('active', onlyFavorites);
    favoritesBtn.setAttribute('aria-pressed', String(onlyFavorites));
    updateProjects();
});

// Первый вызов — после подключения всех событий
updateProjects();


// =====================================================
// Лабораторная №13. Поиск, форма, RegExp и валидация
// =====================================================
// В лабе 13 таймеры, Storage и Fetch не использовались. Таймеры и Storage добавлены в лабе 14.


// ===== Задание 1. Локальный репозиторий =====
// Выполняется в терминале VS Code: git init, git status, git add ., git commit


// ===== Задание 2. Поле поиска =====

const searchInput = document.querySelector('#project-search');
const clearSearchBtn = document.querySelector('#clear-search');

// Лаба 14, задание 11: debounce, поиск обновляется через 300 мс после последней буквы
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);      // создаём один раз

searchInput.addEventListener('input', () => {
    query = searchInput.value;       // переменную меняем сразу
    limit = 4;                       // новый запрос — снова первые 4
    delayedUpdate();                 // а карточки перерисуем чуть позже
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    query = '';                      // событие input само не сработает
    limit = 4;
    updateProjects();
});


// ===== Задания 3 и 4. searchProjects() =====
// Сначала искал только по title (задание 3),
// потом добавил description и technologies (задание 4).

function searchProjects(projectsToSearch, query = '') {
    const text = query.trim().toLowerCase();

    return projectsToSearch.filter((project) =>
        project.title.toLowerCase().includes(text) ||
        project.description.toLowerCase().includes(text) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(text))
    );
}
// Пустая строка есть в любой строке, поэтому при пустом запросе вернутся все проекты.

console.log('Поиск "coffee": ' + searchProjects(projects, 'coffee').length);       // по названию
console.log('Поиск "баланса": ' + searchProjects(projects, 'баланса').length);     // по описанию
console.log('Поиск " REACT ": ' + searchProjects(projects, ' REACT ').length);     // по технологии
console.log('Поиск "xyz": ' + searchProjects(projects, 'xyz').length);             // 0
console.log('Пустой запрос: ' + searchProjects(projects, '').length);              // 12


// ===== Задание 5. Единое обновление =====
// Переменная query объявлена в лабе 12 рядом с category и technology,
// а в updateProjects() первым шагом вызывается searchProjects().


// ===== Задание 6. Форма обратной связи =====
// HTML формы в index.html (секция #contact), стили в конце css/styles.css.

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const phoneInput = document.querySelector('#contact-phone');
const serviceSelect = document.querySelector('#contact-service');
const messageInput = document.querySelector('#contact-message');
const agreementInput = document.querySelector('#contact-agreement');


// Обработчик submit из лабы 13 заменён в лабе 14 (задание 13), он в конце файла.


// ===== Общая функция показа результата =====

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const phoneError = document.querySelector('#phone-error');
const serviceError = document.querySelector('#service-error');
const messageError = document.querySelector('#message-error');
const agreementError = document.querySelector('#agreement-error');

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle('invalid', message !== '');
    input.classList.toggle('valid', message === '');
    input.setAttribute('aria-invalid', String(message !== ''));
    return message === '';           // true, если ошибки нет
}


// ===== Задание 8. Имя =====

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;   // буквы, между словами пробел или дефис


function validateName() {
    const name = nameInput.value.trim();
    const valid = name.length >= 2 && name.length <= 50 && nameRe.test(name);
    return showResult(nameInput, nameError, valid ? '' : 'Имя: от 2 до 50 букв');
}


// ===== Задание 9. Email =====

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    // что-то @ что-то . что-то

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? '' : 'Введите корректный email');
}


// ===== Задание 10. Телефон =====

const phoneRe = /^\+996\d{9}$/;                  // +996 и ровно 9 цифр

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');   // убираем пробелы, скобки, дефисы
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError, valid ? '' : 'Номер в формате +996 (700) 123-456');
}


// ===== Задание 11. Маска телефона =====

let oldDigits = '';      // цифры номера до последнего изменения

phoneInput.addEventListener('input', (event) => {
    const value = phoneInput.value.trim();
    let digits = value.replace(/\D/g, '');       // оставляем только цифры

    // человек сам набирает код: "+", "+9", "+99", "+996" — пока не мешаем
    if (value.startsWith('+') && '996'.startsWith(digits)) {
        oldDigits = '';
        return;
    }

    // чужой код страны не переделываем, его отклонит проверка
    if (value.startsWith('+') && !digits.startsWith('996')) {
        oldDigits = '';
        return;
    }

    // убираем код 996, чтобы он не повторился
    if (value.startsWith('+') || (digits.startsWith('996') && digits.length > 9)) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);                 // не больше 9 цифр

    // Backspace стёр скобку или дефис — тогда стираем и цифру перед ним
    if (event.inputType === 'deleteContentBackward' && digits === oldDigits) {
        digits = digits.slice(0, -1);
    }
    oldDigits = digits;

    let result = digits ? `+996 (${digits.slice(0, 3)}` : '';
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    phoneInput.value = result;
});


// ===== Задание 12. Услуга, сообщение, согласие =====

const messageCount = document.querySelector('#message-count');

function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

// Лаба 14, задание 5: черновик сообщения
messageInput.value = localStorage.getItem('draft') ?? '';
updateMessageCounter();

messageInput.addEventListener('input', () => {
    updateMessageCounter();
    localStorage.setItem('draft', messageInput.value);
});

function validateService() {
    const valid = serviceSelect.value !== '';
    return showResult(serviceSelect, serviceError, valid ? '' : 'Выберите услугу');
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(messageInput, messageError, valid ? '' : 'Сообщение: от 10 до 500 символов');
}

function validateAgreement() {
    const valid = agreementInput.checked;
    return showResult(agreementInput, agreementError, valid ? '' : 'Нужно ваше согласие');
}


// ===== Задание 13. Очистка после успеха =====

function clearFormStyles() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
    fields.forEach((field) => {
        field.classList.remove('valid', 'invalid');
        field.removeAttribute('aria-invalid');
    });

    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];
    errors.forEach((error) => {
        error.textContent = '';
    });

    messageCount.textContent = '0';
    oldDigits = '';
}
// Эта функция вызывается после успешной отправки (лаба 14, задание 13).


// ===== Задание 14. Кнопки «Заказать» в услугах =====

// значения совпадают с option value в select, порядок как в developer.services
const serviceValues = ['landing', 'layout', 'interactive', 'webapp'];
const serviceCards = document.querySelectorAll('#services-list .service-card');

serviceCards.forEach((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('order-button');
    button.textContent = 'Заказать';
    button.dataset.service = serviceValues[index];       // атрибут data-service

    button.addEventListener('click', () => {
        serviceSelect.value = button.dataset.service;
        validateService();                               // убираем старую ошибку
        contactForm.scrollIntoView({ behavior: 'smooth' });
        nameInput.focus({ preventScroll: true });        // чтобы фокус не прервал прокрутку
    });

    card.appendChild(button);
});


// ===== Задание 15. GitHub =====
// git remote add origin ..., git branch -M main, git push -u origin main
// Описание проекта — в README.md


// =====================================================
// Лабораторная №14. JSON, Storage, таймеры и асинхронность
// =====================================================
// Задания 3, 4, 5, 7, 8 и 11 дописаны выше, рядом с кодом, который они меняют.


// ===== Задание 1. Работа с JSON =====

const jsonProjects = JSON.stringify(projects);
const restored = JSON.parse(jsonProjects);

console.log('Тип строки: ' + typeof jsonProjects);              // string
console.log('Тип после parse: ' + typeof restored);             // object
console.log('Проектов было: ' + projects.length + ', стало: ' + restored.length);


// ===== Задание 2. LocalStorage =====
// Проверяется на отдельной странице storage-test.html.


// ===== Задание 6. SessionStorage =====

const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
sessionStorage.setItem('visits', String(visits));
document.querySelector('#visits').textContent = visits;
console.log('Загрузок в этой вкладке: ' + visits);


// ===== Задания 9 и 10. Автоматический слайдер =====

const slider = document.querySelector('#reviews-slider');
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;              // таймер уже работает
    intervalId = setInterval(nextSlide, 3000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

slider.addEventListener('mouseenter', stopSlider);
slider.addEventListener('mouseleave', startSlider);
startSlider();


// ===== Задание 12. Promise =====

function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve('Заявка принята!');
            } else {
                reject(new Error('Ошибка отправки'));
            }
        }, 2000);
    });
}

// проверяем оба варианта
sendForm(true)
    .then((result) => console.log('then: ' + result))
    .catch((err) => console.log('catch: ' + err.message))
    .finally(() => console.log('finally (успех)'));

sendForm(false)
    .then((result) => console.log('then: ' + result))
    .catch((err) => console.log('catch: ' + err.message))
    .finally(() => console.log('finally (ошибка)'));


// ===== Задание 14. Состояния формы =====

const formStatus = document.querySelector('#form-status');
const spinner = formStatus.querySelector('.spinner');
const statusText = document.querySelector('#status-text');
const sendBtn = document.querySelector('#send-btn');

function setState(type, message = '') {
    formStatus.classList.remove('loading', 'success', 'error');
    formStatus.classList.add(type);
    formStatus.hidden = false;
    spinner.hidden = type !== 'loading';
    statusText.textContent = message;
    sendBtn.disabled = type === 'loading';
}


// ===== Задание 13. Асинхронная отправка формы =====

let sending = false;

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();                        // страница не перезагружается
    if (sending) return;                           // форма уже отправляется

    // все шесть проверок из лабы 13
    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];
    if (!checks.every(Boolean)) {
        formStatus.hidden = true;
        return;
    }

    const data = Object.fromEntries(new FormData(contactForm));
    console.log(data);

    sending = true;
    setState('loading', 'Отправляем...');

    try {
        const result = await sendForm(Math.random() > 0.3);   // примерно 3 из 10 — ошибка
        contactForm.reset();
        clearFormStyles();
        updateMessageCounter();
        localStorage.removeItem('draft');
        setState('success', result);
    } catch (err) {
        setState('error', err.message);            // данные в форме остаются
    } finally {
        sending = false;
        sendBtn.disabled = false;
    }
});


// ===== Задание 15. GitHub =====
// git status, git add ., git commit -m "Complete laboratory work 14", git push
