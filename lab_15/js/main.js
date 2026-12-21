// Задания 11 и 12: точка входа. Остальные модули подключаются через import
import { initTheme } from './theme.js';
import { initFAQ } from './faq.js';
import { initForm } from './form.js';
import { initProfile } from './profile.js';
import { initProjects } from './projects.js';
import { initSlider } from './reviews.js';
import { initRetry, reload } from './content.js';
import { initBlog, loadBlog } from './blog.js';
import { countVisit } from './storage.js';

async function init() {
    // всё, что подключает обработчики, вызывается один раз
    initTheme();
    initFAQ();
    initForm();
    initProfile();
    initProjects();      // здесь же восстанавливаются сохранённые фильтры
    initSlider();
    initRetry();
    initBlog();
    countVisit();

    // локальные данные и Blog грузятся независимо друг от друга
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
