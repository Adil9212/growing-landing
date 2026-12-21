// Визуальные эффекты. Только оформление:
// данные, разметка и логика лабораторной не меняются.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;


// ===== 1. Подсветка сетки вокруг курсора =====

if (finePointer && !reduceMotion) {
    window.addEventListener('pointermove', (event) => {
        document.body.style.setProperty('--mx', event.clientX + 'px');
        document.body.style.setProperty('--my', event.clientY + 'px');
    }, { passive: true });
}


// ===== 2. Код в карточке печатается сам =====

function typeCode(codeLines) {
    const lines = codeLines.querySelectorAll('p');

    // запоминаем высоту, чтобы карточка не «прыгала», пока текст пустой
    codeLines.style.minHeight = codeLines.offsetHeight + 'px';

    // собираем все кусочки текста по порядку и очищаем их
    const queue = [];
    lines.forEach((line) => {
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            queue.push({ line, node, text: node.textContent });
            node.textContent = '';
        }
    });

    let item = 0;
    let char = 0;
    let currentLine = null;

    function step() {
        if (item >= queue.length) {
            currentLine.classList.remove('is-busy');     // в конце курсор просто мигает
            return;
        }

        const part = queue[item];
        if (part.line !== currentLine) {                 // перешли на новую строку
            if (currentLine) currentLine.classList.remove('typing', 'is-busy');
            currentLine = part.line;
            currentLine.classList.add('typing', 'is-busy');
        }

        char++;
        part.node.textContent = part.text.slice(0, char);

        let delay = 24 + Math.random() * 40;             // неровный темп, как у человека
        if (char >= part.text.length) {
            item++;
            char = 0;
            const next = queue[item];
            if (next && next.line !== part.line) delay = 220;   // пауза в конце строки
        }
        setTimeout(step, delay);
    }

    // ждём, пока карточка появится (на главной сначала идёт загрузка в терминале)
    setTimeout(step, document.querySelector('.boot') ? 2000 : 700);
}


// ===== 3. Наклон карточки и блик за курсором =====

function addTilt(card) {
    const area = card.closest('.hero-visual') ?? card;

    area.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;      // 0 … 1
        const y = (event.clientY - rect.top) / rect.height;

        card.classList.add('is-tilting');
        card.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });

    area.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
    });
}


document.querySelectorAll('.code-card').forEach((card) => {
    if (reduceMotion) return;
    typeCode(card.querySelector('.code-lines'));
    if (finePointer) addTilt(card);
});
