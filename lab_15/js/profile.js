// Данные о разработчике (лабораторные №8–10): имя, навыки, статистика

const developer = {
    name: 'Адиль',
    position: 'JavaScript Developer',
    projectCount: 9,
    monthsLearning: 2,
    isAvailable: true,
    skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'],
    contacts: {
        email: 'student@example.com',
        city: 'Бишкек'
    }
};

function setText(selector, text) {
    document.querySelector(selector).textContent = text;
}

export function initProfile() {
    setText('#developer-name', 'Привет! Я ' + developer.name + ' 👋');
    setText('#developer-position', developer.position);
    setText('#developer-city', 'Город: ' + developer.contacts.city);
    setText('#developer-email', 'Email: ' + developer.contacts.email);
    setText('#developer-availability',
        developer.isAvailable ? 'Открыт к новым проектам' : 'Сейчас не принимаю проекты');

    setText('#stat-projects', developer.projectCount);
    setText('#stat-experience', developer.monthsLearning);
    setText('#stat-skills', developer.skills.length);
    setText('#skills-count', developer.skills.length);

    const skillsList = document.querySelector('#skills-list');
    developer.skills.forEach((skill) => {
        const tag = document.createElement('span');
        tag.classList.add('skill');
        tag.textContent = skill;
        skillsList.appendChild(tag);
    });
}
