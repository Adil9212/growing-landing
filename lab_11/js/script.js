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

themeBtn.addEventListener('click', (event) => {
    console.log(event.type, event.target);            // задание 3

    document.body.classList.toggle('dark');           // задание 4

    const isDark = document.body.classList.contains('dark');   // задание 5

    if (isDark) {
        themeBtn.textContent = '☀';
        themeBtn.setAttribute('aria-label', 'Включить светлую тему');
        themeBtn.setAttribute('aria-pressed', 'true');
    } else {
        themeBtn.textContent = '☾';
        themeBtn.setAttribute('aria-label', 'Включить тёмную тему');
        themeBtn.setAttribute('aria-pressed', 'false');
    }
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

function renderSlide() {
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

renderSlide();
