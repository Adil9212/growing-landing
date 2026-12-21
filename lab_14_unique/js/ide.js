// Редактор кода вокруг сайта: номера строк, проводник, статус-бар,
// миникарта и палитра команд. Логика лабораторных лежит в script.js
// и здесь не меняется.

const LINE = 28;                                   // высота строки, как --line-h в CSS
const editor = document.querySelector('#editor');
const codeArea = editor.querySelector('.code-area');
const gutter = document.querySelector('#gutter');
const sbPos = document.querySelector('#sb-pos');


// ===== 1. Номера строк =====

let lineCount = 0;

function renderGutter() {
    const count = Math.ceil(codeArea.offsetHeight / LINE);
    if (count === lineCount) return;
    lineCount = count;
    gutter.textContent = Array.from({ length: count }, (_, i) => i + 1).join('\n');
}


// ===== 2. Подсветка строки под курсором и позиция в статус-баре =====

let pointerY = null;
let pointerX = 0;

function updateCursorLine() {
    if (pointerY === null) return;
    const rect = editor.getBoundingClientRect();
    const line = Math.floor((pointerY - rect.top) / LINE);
    const column = Math.max(1, Math.floor((pointerX - codeArea.getBoundingClientRect().left) / 8.4) + 1);
    editor.style.setProperty('--cy', line * LINE + 'px');
    sbPos.textContent = 'Стр ' + (line + 1) + ', кол ' + column;
}

editor.addEventListener('pointermove', (event) => {
    pointerY = event.clientY;
    pointerX = event.clientX;
    updateCursorLine();
});

editor.addEventListener('pointerleave', () => {
    pointerY = null;
    editor.style.setProperty('--cy', '-100px');
});

window.addEventListener('scroll', updateCursorLine, { passive: true });


// ===== 3. Проводник: какой «файл» сейчас открыт =====

const fileLinks = document.querySelectorAll('.files a[data-file]');
const crumbFile = document.querySelector('#crumb-file');
const sbFile = document.querySelector('#sb-file');
const navToggle = document.querySelector('#nav-toggle');

function setActiveFile(link) {
    fileLinks.forEach((other) => other.classList.toggle('active', other === link));
    crumbFile.textContent = link.dataset.file;
    sbFile.textContent = link.dataset.file;
}

// активный раздел — последний, чей верх уже прошёл 40% высоты экрана
const fileSections = [...fileLinks].map((link) => document.querySelector(link.getAttribute('href')));
let activeIndex = -1;

function updateActiveFile() {
    const mark = window.innerHeight * 0.4;
    let index = 0;
    fileSections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= mark) index = i;
    });
    if (index !== activeIndex) {
        activeIndex = index;
        setActiveFile(fileLinks[index]);
    }
}

window.addEventListener('scroll', updateActiveFile, { passive: true });

// на телефоне проводник закрывается после выбора раздела
document.querySelectorAll('.files a').forEach((link) => {
    link.addEventListener('click', () => {
        navToggle.checked = false;
    });
});
updateActiveFile();


// ===== 4. Ошибки формы в статус-баре =====

const sbProblems = document.querySelector('#sb-problems');
const form = document.querySelector('#contact-form');

function errorsWord(n) {
    const last = n % 10;
    const lastTwo = n % 100;
    if (last === 1 && lastTwo !== 11) return 'ошибка';
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'ошибки';
    return 'ошибок';
}

function updateProblems() {
    const count = form.querySelectorAll('.invalid').length;
    sbProblems.textContent = (count ? '⊗ ' : '✓ ') + count + ' ' + errorsWord(count);
    sbProblems.classList.toggle('has-errors', count > 0);
    sbProblems.title = count ? 'Перейти к первой ошибке в форме' : '';
}

new MutationObserver(updateProblems).observe(form, { subtree: true, attributes: true, attributeFilter: ['class'] });

sbProblems.addEventListener('click', () => {
    const first = form.querySelector('.invalid');
    if (first) {
        first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        first.focus({ preventScroll: true });
    }
});


// ===== 5. Миникарта =====

const minimap = document.querySelector('#minimap');
const canvas = document.querySelector('#minimap-canvas');
const view = document.querySelector('#minimap-view');
const ctx = canvas.getContext('2d');
let scale = 1;

// какие элементы рисовать и как
const shapes = 'h1, h2, h3, p, li, label, blockquote, input, select, textarea, button, img, ' +
    '.service-card, .project-card, .stats-grid, .review-card, .repl, .code-card, .build-panel, .contact-section, .about-panel';

function drawMinimap() {
    if (minimap.offsetParent === null) return;      // миникарта скрыта на узком экране

    const width = minimap.clientWidth;
    const height = minimap.clientHeight;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const styles = getComputedStyle(document.body);
    const accent = styles.getPropertyValue('--accent').trim();
    const ink = styles.getPropertyValue('--muted').trim();
    const line = styles.getPropertyValue('--line').trim();

    const area = codeArea.getBoundingClientRect();
    const pageHeight = document.documentElement.scrollHeight;
    scale = height / pageHeight;
    const scaleX = (width - 12) / area.width;

    codeArea.querySelectorAll(shapes).forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = 6 + (rect.left - area.left) * scaleX;
        const y = (rect.top + window.scrollY) * scale;
        const w = rect.width * scaleX;
        const h = Math.max(rect.height * scale, 1);
        const tag = el.tagName;

        if (el.matches('.service-card, .project-card, .stats-grid, .review-card, .about-panel')) {
            ctx.strokeStyle = line;
            ctx.strokeRect(x + .5, y + .5, w - 1, h - 1);
        } else if (el.matches('.repl, .code-card, .build-panel, .contact-section')) {
            ctx.fillStyle = '#1b1a2b';
            ctx.fillRect(x, y, w, h);
        } else if (tag === 'IMG') {
            ctx.fillStyle = accent;
            ctx.globalAlpha = .25;
            ctx.fillRect(x, y, w, h);
            ctx.globalAlpha = 1;
        } else {
            // текст: строки разной длины, как в настоящей миникарте
            const rows = Math.max(1, Math.round(rect.height / 26));
            ctx.fillStyle = /H[123]/.test(tag) ? accent : ink;
            ctx.globalAlpha = /H[123]/.test(tag) ? .9 : .45;
            for (let r = 0; r < rows; r++) {
                const k = 0.55 + ((index * 7 + r * 13) % 10) / 22;
                ctx.fillRect(x, y + r * Math.max(h / rows, 1.5), w * k, Math.max(Math.min(h / rows - .6, 2.2), 1));
            }
            ctx.globalAlpha = 1;
        }
    });
    moveView();
}

function moveView() {
    view.style.top = window.scrollY * scale + 'px';
    view.style.height = window.innerHeight * scale + 'px';
}

function scrollFromMinimap(event) {
    const rect = minimap.getBoundingClientRect();
    const y = (event.clientY - rect.top) / scale - window.innerHeight / 2;
    window.scrollTo({ top: y, behavior: 'instant' });
}

minimap.addEventListener('pointerdown', (event) => {
    minimap.setPointerCapture(event.pointerId);
    scrollFromMinimap(event);
});

minimap.addEventListener('pointermove', (event) => {
    if (minimap.hasPointerCapture(event.pointerId)) scrollFromMinimap(event);
});

window.addEventListener('scroll', moveView, { passive: true });


// перерисовка, когда меняется высота страницы или тема
let redrawTimer = null;

function scheduleRedraw() {
    clearTimeout(redrawTimer);
    redrawTimer = setTimeout(() => {
        renderGutter();
        drawMinimap();
    }, 120);
}

new ResizeObserver(scheduleRedraw).observe(codeArea);
new MutationObserver(scheduleRedraw).observe(document.body, { attributes: true, attributeFilter: ['class'] });
window.addEventListener('resize', scheduleRedraw);
document.fonts.ready.then(scheduleRedraw);
renderGutter();


// ===== 6. Палитра команд (Ctrl+K) =====

const palette = document.querySelector('#palette');
const paletteInput = document.querySelector('#palette-input');
const paletteList = document.querySelector('#palette-list');
const themeButton = document.querySelector('#theme-toggle');

function goTo(selector) {
    document.querySelector(selector).scrollIntoView({ behavior: 'smooth' });
}

// разделы берём из проводника, подсказка — заголовок раздела
const commands = [...fileLinks].map((link) => {
    const section = document.querySelector(link.getAttribute('href'));
    const heading = section.querySelector('h1, h2');
    return {
        name: link.dataset.file,
        hint: heading ? heading.textContent.replace(/<\/?h1>/g, '').trim() : '',
        run: () => goTo(link.getAttribute('href'))
    };
});

commands.push(
    { name: 'Сменить тему', hint: 'светлая или тёмная', run: () => themeButton.click() },
    { name: 'Открыть about.html', hint: 'страница обо мне', run: () => { location.href = 'about.html'; } },
    { name: 'Скопировать email', hint: 'hello@example.com', run: () => navigator.clipboard?.writeText('hello@example.com') },
    { name: 'Наверх', hint: 'в начало страницы', run: () => goTo('#top') }
);

let found = commands;
let selected = 0;

function renderPalette() {
    const text = paletteInput.value.trim().toLowerCase();
    found = commands.filter((cmd) => (cmd.name + ' ' + cmd.hint).toLowerCase().includes(text));
    selected = Math.min(selected, Math.max(found.length - 1, 0));
    paletteList.replaceChildren();

    if (found.length === 0) {
        const empty = document.createElement('li');
        empty.classList.add('empty');
        empty.textContent = 'Ничего не найдено. Попробуйте «projects» или «тема».';
        paletteList.appendChild(empty);
        paletteInput.removeAttribute('aria-activedescendant');
        return;
    }

    found.forEach((cmd, index) => {
        const item = document.createElement('li');
        item.id = 'cmd-' + index;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', String(index === selected));

        const name = document.createElement('span');
        name.textContent = cmd.name;
        const hint = document.createElement('small');
        hint.textContent = cmd.hint;

        item.append(name, hint);
        item.addEventListener('click', () => runCommand(index));
        item.addEventListener('pointermove', () => {
            if (selected !== index) {
                selected = index;
                renderPalette();
            }
        });
        paletteList.appendChild(item);
    });
    paletteInput.setAttribute('aria-activedescendant', 'cmd-' + selected);
    paletteList.children[selected].scrollIntoView({ block: 'nearest' });
}

function openPalette() {
    paletteInput.value = '';
    selected = 0;
    renderPalette();
    palette.showModal();
    paletteInput.focus();
}

function runCommand(index) {
    const cmd = found[index];
    if (!cmd) return;
    palette.close();
    cmd.run();
}

document.querySelector('#palette-open').addEventListener('click', openPalette);

document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (palette.open) palette.close();
        else openPalette();
    }
});

paletteInput.addEventListener('input', () => {
    selected = 0;
    renderPalette();
});

paletteInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
        event.preventDefault();
        selected = (selected + 1) % Math.max(found.length, 1);
        renderPalette();
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        selected = (selected - 1 + found.length) % Math.max(found.length, 1);
        renderPalette();
    } else if (event.key === 'Enter') {
        event.preventDefault();
        runCommand(selected);
    }
});

// клик по затемнённому фону закрывает палитру
palette.addEventListener('click', (event) => {
    if (event.target === palette) palette.close();
});
