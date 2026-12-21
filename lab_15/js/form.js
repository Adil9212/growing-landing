// Контактная форма: проверки (лаба 13), черновик и имитация отправки (лаба 14)

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const phoneInput = document.querySelector('#contact-phone');
const serviceSelect = document.querySelector('#contact-service');
const messageInput = document.querySelector('#contact-message');
const agreementInput = document.querySelector('#contact-agreement');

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

// Имя

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;   // буквы, между словами пробел или дефис

function validateName() {
    const name = nameInput.value.trim();
    const valid = name.length >= 2 && name.length <= 50 && nameRe.test(name);
    return showResult(nameInput, nameError, valid ? '' : 'Имя: от 2 до 50 букв');
}

// Email

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    // что-то @ что-то . что-то

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? '' : 'Введите корректный email');
}

// Телефон

const phoneRe = /^\+996\d{9}$/;                  // +996 и ровно 9 цифр

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');   // убираем пробелы, скобки, дефисы
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError, valid ? '' : 'Номер в формате +996 (700) 123-456');
}

// Маска телефона

let oldDigits = '';      // цифры номера до последнего изменения

// Услуга, сообщение, согласие

const messageCount = document.querySelector('#message-count');

function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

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

// очистка после успешной отправки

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

let sending = false;

// кнопка «Заказать» в услугах выбирает услугу и ведёт к форме
export function chooseService(value) {
    serviceSelect.value = value;
    validateService();
    contactForm.scrollIntoView({ behavior: 'smooth' });
    nameInput.focus({ preventScroll: true });
}

export function initForm() {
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

    // Лаба 14, задание 5: черновик сообщения
    messageInput.value = localStorage.getItem('draft') ?? '';
    updateMessageCounter();

    messageInput.addEventListener('input', () => {
        updateMessageCounter();
        localStorage.setItem('draft', messageInput.value);
    });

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
}
