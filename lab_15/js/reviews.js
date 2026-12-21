// Слайдер отзывов. Данные приходят из data/reviews.json

let reviews = [];
let currentIndex = 0;
let intervalId = null;

const slider = document.querySelector('#reviews-slider');
const reviewText = document.querySelector('#review-text');
const reviewAuthor = document.querySelector('#review-author');
const reviewAvatar = document.querySelector('.review-avatar');
const reviewStars = document.querySelector('.review-stars');
const reviewCounter = document.querySelector('#review-counter');

function renderSlide() {
    const review = reviews[currentIndex];

    reviewText.textContent = '«' + review.text + '»';
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.author[0];
    reviewStars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    reviewStars.setAttribute('aria-label', 'Оценка ' + review.rating + ' из 5');
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, '0') + ' / ' + String(reviews.length).padStart(2, '0');
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function startSlider() {
    // при пустом массиве таймер не запускаем
    if (intervalId !== null || reviews.length === 0) return;
    intervalId = setInterval(nextSlide, 5000);
}

export function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

// Задание 5: новые данные, начинаем с первого отзыва
export function setReviews(data) {
    stopSlider();
    reviews = data;
    currentIndex = 0;

    if (reviews.length > 0) {
        renderSlide();
        startSlider();
    }
}

// обработчики вешаются один раз, при повторной загрузке они не дублируются
export function initSlider() {
    document.querySelector('#prev-review').addEventListener('click', prevSlide);
    document.querySelector('#next-review').addEventListener('click', nextSlide);
    slider.addEventListener('mouseenter', stopSlider);
    slider.addEventListener('mouseleave', startSlider);
}
