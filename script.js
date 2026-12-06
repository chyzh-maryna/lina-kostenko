

class Question {
    constructor(data, index) {
        this.data = data;
        this.index = index;
        this.questionText = data.question;
        this.type = data.type;
        this.levelLabel = data.levelLabel || '';
    }

    // Статичний метод для перемішування масиву 
    static shuffleArray(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    // Базовий метод створення картки питання в DOM
    createWrapper(typeLabel) {
        const div = document.createElement('div');
        div.className = 'question-item';
        div.dataset.index = this.index;

        const tag = document.createElement('span');
        tag.className = 'question-type-tag';
        tag.textContent = `${this.levelLabel} • ${typeLabel}`;

        const title = document.createElement('div');
        title.className = 'question-title';
        title.textContent = `${this.index + 1}. ${this.questionText}`;

        div.appendChild(tag);
        div.appendChild(title);

        if (this.data.code) {
            const pre = document.createElement('pre');
            pre.className = 'code-snippet';
            pre.textContent = this.data.code;
            div.appendChild(pre);
        }

        return div;
    }

    render() {
        return this.createWrapper('Питання');
    }

    checkAnswer(questionElement) {
        return false;
    }
}

// 1. Питання з однією відповіддю (Radio buttons)
class RadioQuestion extends Question {
    render() {
        const wrapper = this.createWrapper('Одна правильна відповідь');
        const shuffledOptions = Question.shuffleArray(this.data.options);

        shuffledOptions.forEach(opt => {
            const label = document.createElement('label');
            label.className = 'option-label';

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = `q_${this.index}`;
            input.value = opt;

            const span = document.createElement('span');
            span.textContent = opt;

            label.appendChild(input);
            label.appendChild(span);
            wrapper.appendChild(label);
        });

        return wrapper;
    }

    checkAnswer(questionElement) {
        const checked = questionElement.querySelector(`input[name="q_${this.index}"]:checked`);
        return checked ? checked.value === this.data.correct : false;
    }
}

// 2. Питання з кількома відповідями (Checkboxes)
class CheckboxQuestion extends Question {
    render() {
        const wrapper = this.createWrapper('Кілька правильних відповідей');
        const shuffledOptions = Question.shuffleArray(this.data.options);

        shuffledOptions.forEach(opt => {
            const label = document.createElement('label');
            label.className = 'option-label';

            const input = document.createElement('input');
            input.type = 'checkbox';
            input.name = `q_${this.index}`;
            input.value = opt;

            const span = document.createElement('span');
            span.textContent = opt;

            label.appendChild(input);
            label.appendChild(span);
            wrapper.appendChild(label);
        });

        return wrapper;
    }

    checkAnswer(questionElement) {
        const checkedNodes = questionElement.querySelectorAll(`input[name="q_${this.index}"]:checked`);
        const selected = Array.from(checkedNodes).map(el => el.value);
        const correct = this.data.correct;

        if (selected.length !== correct.length) return false;
        return correct.every(item => selected.includes(item));
    }
}

// 3. Випадаючий список (Select)
class SelectQuestion extends Question {
    render() {
        const wrapper = this.createWrapper('Вибір зі списку');
        const select = document.createElement('select');
        select.name = `q_${this.index}`;

        const defaultOpt = document.createElement('option');
        defaultOpt.value = '';
        defaultOpt.textContent = '-- Оберіть варіант --';
        select.appendChild(defaultOpt);

        const shuffledOptions = Question.shuffleArray(this.data.options);
        shuffledOptions.forEach(opt => {
            const option = document.createElement('option');
            option.value = opt;
            option.textContent = opt;
            select.appendChild(option);
        });

        wrapper.appendChild(select);
        return wrapper;
    }

    checkAnswer(questionElement) {
        const select = questionElement.querySelector('select');
        return select && select.value === this.data.correct;
    }
}

// 4. Заповнення пропусків (Fill) та Виправлення помилок (Debug)
class TextCodeQuestion extends Question {
    render() {
        const labelText = this.type === 'fill' ? 'Заповнення пропуску в коді' : 'Виправлення помилки в коді';
        const wrapper = this.createWrapper(labelText);

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'code-input';
        input.placeholder = this.type === 'fill' ? 'Введіть пропущений фрагмент...' : 'Введіть виправлений рядок коду...';

        wrapper.appendChild(input);
        return wrapper;
    }

    checkAnswer(questionElement) {
        const input = questionElement.querySelector('input');
        if (!input) return false;
        const normalize = str => str.trim().replace(/\s+/g, ' ');
        const userAns = normalize(input.value);
        const rightAns = normalize(this.data.correct);
        const altAns = this.data.altCorrect ? normalize(this.data.altCorrect) : null;

        return userAns === rightAns || (altAns !== null && userAns === altAns);
    }
}

// 5. Написання коду з динамічною перевіркою (Textarea)
class LiveCodeQuestion extends Question {
    render() {
        const wrapper = this.createWrapper('Написання коду (динамічна перевірка)');

        const textarea = document.createElement('textarea');
        textarea.rows = 4;
        textarea.placeholder = this.data.placeholder || 'Напишіть ваш код тут...';

        const feedback = document.createElement('div');
        feedback.className = 'live-feedback live-warn';
        feedback.textContent = 'Очікується введення коду...';

        textarea.addEventListener('input', () => {
            const val = textarea.value;
            const matched = this.data.keywords.filter(kw => val.includes(kw));

            if (val.trim().length === 0) {
                feedback.className = 'live-feedback live-warn';
                feedback.textContent = 'Очікується введення коду...';
            } else if (matched.length === this.data.keywords.length) {
                feedback.className = 'live-feedback live-ok';
                feedback.textContent = 'Усі ключові конструкції присутні!';
            } else {
                feedback.className = 'live-feedback live-warn';
                feedback.textContent = `Знайдено елементів: ${matched.length} з ${this.data.keywords.length}`;
            }
        });

        wrapper.appendChild(textarea);
        wrapper.appendChild(feedback);
        return wrapper;
    }

    checkAnswer(questionElement) {
        const textarea = questionElement.querySelector('textarea');
        if (!textarea) return false;
        const val = textarea.value;
        return this.data.keywords.every(kw => val.includes(kw));
    }
}

// 6. Встановлення відповідності (Drag & Drop API)
class DragDropQuestion extends Question {
    render() {
        const wrapper = this.createWrapper('Встановлення відповідності (Drag & Drop)');
        const dndContainer = document.createElement('div');
        dndContainer.className = 'dnd-container';

        const pool = document.createElement('div');
        pool.className = 'dnd-pool';
        pool.dataset.role = 'pool';

        const shuffledRights = Question.shuffleArray(this.data.pairs.map(p => p.right));
        shuffledRights.forEach((text, idx) => {
            const item = document.createElement('div');
            item.className = 'drag-item';
            item.draggable = true;
            item.id = `drag_${this.index}_${idx}`;
            item.textContent = text;
            item.dataset.value = text;
            pool.appendChild(item);
        });

        const targets = document.createElement('div');
        targets.className = 'dnd-targets';

        this.data.pairs.forEach(pair => {
            const row = document.createElement('div');
            row.className = 'dnd-row';

            const leftLabel = document.createElement('strong');
            leftLabel.textContent = pair.left;

            const dropZone = document.createElement('div');
            dropZone.className = 'drop-zone';
            dropZone.dataset.expected = pair.right;

            row.appendChild(leftLabel);
            row.appendChild(dropZone);
            targets.appendChild(row);
        });

        dndContainer.appendChild(pool);
        dndContainer.appendChild(targets);
        wrapper.appendChild(dndContainer);
        return wrapper;
    }

    checkAnswer(questionElement) {
        const zones = questionElement.querySelectorAll('.drop-zone');
        return Array.from(zones).every(zone => {
            const item = zone.querySelector('.drag-item');
            return item && item.dataset.value === zone.dataset.expected;
        });
    }
}


class Quiz {
    constructor(studentName, studentGroup) {
        this.studentName = studentName;
        this.studentGroup = studentGroup;
        this.questions = [];
        this.score = 0;
    }

    createQuestionInstance(data, index) {
        switch (data.type) {
            case 'radio': return new RadioQuestion(data, index);
            case 'checkbox': return new CheckboxQuestion(data, index);
            case 'select': return new SelectQuestion(data, index);
            case 'fill':
            case 'debug': return new TextCodeQuestion(data, index);
            case 'code': return new LiveCodeQuestion(data, index);
            case 'dnd': return new DragDropQuestion(data, index);
            default: return new Question(data, index);
        }
    }

    // Обираємо по 4 випадкові питання з кожного рівня (разом 12 питань)
    init() {
        const easyPart = Question.shuffleArray(QUESTIONS_BANK.easy)
            .slice(0, 4)
            .map(q => ({ ...q, levelLabel: 'Початковий рівень' }));

        const mediumPart = Question.shuffleArray(QUESTIONS_BANK.medium)
            .slice(0, 4)
            .map(q => ({ ...q, levelLabel: 'Середній рівень' }));

        const hardPart = Question.shuffleArray(QUESTIONS_BANK.hard)
            .slice(0, 4)
            .map(q => ({ ...q, levelLabel: 'Складний рівень' }));

        const combinedTwelve = [...easyPart, ...mediumPart, ...hardPart];
        this.questions = combinedTwelve.map((qData, idx) => this.createQuestionInstance(qData, idx));
    }

    renderQuestions(container) {
        container.innerHTML = '';
        this.questions.forEach(q => {
            container.appendChild(q.render());
        });
    }

    evaluate(container) {
        const questionNodes = container.querySelectorAll('.question-item');
        const results = this.questions.map((q, idx) => {
            const isCorrect = q.checkAnswer(questionNodes[idx]);
            return {
                number: idx + 1,
                level: q.levelLabel,
                text: q.questionText,
                isCorrect
            };
        });

        this.score = results.reduce((sum, item) => sum + (item.isCorrect ? 1 : 0), 0);
        return results;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const headerStudent = document.getElementById('header-student');
    const startSection = document.getElementById('start-section');
    const quizSection = document.getElementById('quiz-section');
    const resultSection = document.getElementById('result-section');

    const startForm = document.getElementById('start-form');
    const nameInput = document.getElementById('student-name');
    const groupInput = document.getElementById('student-group');
    const nameError = document.getElementById('name-error');
    const groupError = document.getElementById('group-error');

    const questionsContainer = document.getElementById('questions-container');
    const quizForm = document.getElementById('quiz-form');

    const resultSummary = document.getElementById('result-summary');
    const detailedReview = document.getElementById('detailed-review');
    const restartBtn = document.getElementById('restart-btn');

    const historyBlock = document.getElementById('history-block');
    const historyList = document.getElementById('history-list');
    const clearHistoryBtn = document.getElementById('clear-history-btn');

    let currentQuiz = null;

    // --- Робота з localStorage ---
    function loadHistory() {
        const saved = JSON.parse(localStorage.getItem('js_lab4_results')) || [];
        if (saved.length === 0) {
            historyBlock.classList.add('hidden');
            return;
        }
        historyBlock.classList.remove('hidden');
        historyList.innerHTML = '';

        saved.forEach(entry => {
            const { name, group, score, total, date } = entry;
            const li = document.createElement('li');
            li.textContent = `${date} — ${name} (${group}) | Результат: ${score}/${total}`;
            historyList.appendChild(li);
        });
    }

    function saveResultToStorage(resultObj) {
        const saved = JSON.parse(localStorage.getItem('js_lab4_results')) || [];
        saved.unshift(resultObj);
        localStorage.setItem('js_lab4_results', JSON.stringify(saved.slice(0, 10)));
    }

    clearHistoryBtn.addEventListener('click', () => {
        localStorage.removeItem('js_lab4_results');
        loadHistory();
    });

    loadHistory();

    // --- Валідація форми реєстрації ---
    function validateStartForm() {
        let isValid = true;
        const nameVal = nameInput.value.trim();
        const groupVal = groupInput.value.trim();

        if (nameVal.length < 5 || !nameVal.includes(' ')) {
            nameError.textContent = 'Введіть коректні ПІБ (мінімум ім’я та прізвище через пробіл).';
            nameInput.classList.add('invalid');
            isValid = false;
        } else {
            nameError.textContent = '';
            nameInput.classList.remove('invalid');
        }

        if (groupVal.length < 2) {
            groupError.textContent = 'Введіть назву групи (наприклад, ІПЗ-21).';
            groupInput.classList.add('invalid');
            isValid = false;
        } else {
            groupError.textContent = '';
            groupInput.classList.remove('invalid');
        }

        return isValid;
    }

    // Обробка відправки форми старту тесту
    startForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!validateStartForm()) return;

        const studentName = nameInput.value.trim();
        const studentGroup = groupInput.value.trim();

        headerStudent.textContent = `ГРУПА: ${studentGroup.toUpperCase()} | СТУДЕНТ: ${studentName.toUpperCase()}`;

        currentQuiz = new Quiz(studentName, studentGroup);
        currentQuiz.init();
        currentQuiz.renderQuestions(questionsContainer);

        startSection.classList.add('hidden');
        resultSection.classList.add('hidden');
        quizSection.classList.remove('hidden');
    });

    // --- Делегування подій для Drag & Drop ---
    questionsContainer.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('drag-item')) {
            e.dataTransfer.setData('text/plain', e.target.id);
        }
    });

    questionsContainer.addEventListener('dragover', (e) => {
        const zone = e.target.closest('.drop-zone, .dnd-pool');
        if (zone) {
            e.preventDefault();
            if (zone.classList.contains('drop-zone')) {
                zone.classList.add('drag-over');
            }
        }
    });

    questionsContainer.addEventListener('dragleave', (e) => {
        const zone = e.target.closest('.drop-zone');
        if (zone) {
            zone.classList.remove('drag-over');
        }
    });

    questionsContainer.addEventListener('drop', (e) => {
        const zone = e.target.closest('.drop-zone, .dnd-pool');
        if (!zone) return;

        e.preventDefault();
        zone.classList.remove('drag-over');

        const draggedId = e.dataTransfer.getData('text/plain');
        const draggedEl = document.getElementById(draggedId);
        if (!draggedEl) return;

        const sameQuestion = draggedEl.closest('.question-item') === zone.closest('.question-item');
        if (!sameQuestion) return;

        if (zone.classList.contains('drop-zone') && zone.children.length > 0) {
            const pool = zone.closest('.dnd-container').querySelector('.dnd-pool');
            pool.appendChild(zone.firstElementChild);
        }

        zone.appendChild(draggedEl);
    });

    // --- Завершення тесту та підрахунок результатів ---
    quizForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!currentQuiz) return;

        const reviewResults = currentQuiz.evaluate(questionsContainer);
        const total = currentQuiz.questions.length; // 12 питань
        const score = currentQuiz.score;
        const percent = Math.round((score / total) * 100);

        saveResultToStorage({
            name: currentQuiz.studentName,
            group: currentQuiz.studentGroup,
            score,
            total,
            date: new Date().toLocaleString('uk-UA')
        });

        resultSummary.innerHTML = `
            <p><strong>Студент:</strong> ${currentQuiz.studentName} (${currentQuiz.studentGroup})</p>
            <p><strong>Формат тесту:</strong> 12 питань (по 4 з кожного рівня складності)</p>
            <p><strong>Ваш результат:</strong> ${score} з ${total} балів (${percent}%)</p>
        `;

        detailedReview.innerHTML = '<h3>Деталізація відповідей:</h3>';
        reviewResults.forEach(item => {
            const div = document.createElement('div');
            div.className = `review-item ${item.isCorrect ? 'correct' : 'wrong'}`;
            div.textContent = `${item.number}. [${item.level}] ${item.text} — ${item.isCorrect ? 'Правильно (+1 бал)' : 'Неправильно (0 балів)'}`;
            detailedReview.appendChild(div);
        });

        quizSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        loadHistory();
    });

    restartBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        startSection.classList.remove('hidden');
    });
});