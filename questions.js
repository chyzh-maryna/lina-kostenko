
const QUESTIONS_BANK = {
    // ==========================================
    // 1. ПОЧАТКОВИЙ РІВЕНЬ (15 питань)
    // ==========================================
    easy: [
        {
            type: 'radio',
            question: 'Яке ключове слово використовується для перевірки умови в JavaScript?',
            options: ['if', 'for', 'while', 'loop'],
            correct: 'if'
        },
        {
            type: 'radio',
            question: 'Який оператор використовується для перевірки суворої рівності (за значенням і типом)?',
            options: ['===', '==', '=', '!='],
            correct: '==='
        },
        {
            type: 'radio',
            question: 'Який цикл гарантовано виконається хоча б один раз, навіть якщо умова хибна?',
            options: ['do...while', 'while', 'for', 'for...of'],
            correct: 'do...while'
        },
        {
            type: 'radio',
            question: 'Яке ключове слово негайно перериває виконання циклу?',
            options: ['break', 'continue', 'stop', 'exit'],
            correct: 'break'
        },
        {
            type: 'radio',
            question: 'Яке ключове слово пропускає поточну ітерацію циклу і переходить до наступної?',
            options: ['continue', 'break', 'skip', 'next'],
            correct: 'continue'
        },
        {
            type: 'checkbox',
            question: 'Оберіть усі значення, які в умові if() при перетворенні до Boolean дають false (falsy-значення):',
            options: ['0', '"" (порожній рядок)', 'null', '"false"', '1'],
            correct: ['0', '"" (порожній рядок)', 'null']
        },
        {
            type: 'checkbox',
            question: 'Які з наведених конструкцій є циклами в JavaScript?',
            options: ['for', 'while', 'do...while', 'switch', 'if...else'],
            correct: ['for', 'while', 'do...while']
        },
        {
            type: 'select',
            question: 'Оберіть логічний оператор "І" (AND), який повертає true, лише якщо обидві умови істинні:',
            options: ['&&', '||', '!', '??'],
            correct: '&&'
        },
        {
            type: 'select',
            question: 'Яка конструкція використовується для зручної заміни багатьох перевірок else if на точне значення?',
            options: ['switch...case', 'for...in', 'try...catch', 'do...while'],
            correct: 'switch...case'
        },
        {
            type: 'fill',
            question: 'Заповніть пропуск, щоб умова спрацювала, коли age більший або дорівнює 18:',
            code: 'if (age ___ 18) { console.log("Доступ дозволено"); }',
            correct: '>='
        },
        {
            type: 'fill',
            question: 'Заповніть пропуск, щоб цикл for виконався 5 разів (від 0 до 4):',
            code: 'for (let i = 0; i < ___; i++) { console.log(i); }',
            correct: '5'
        },
        {
            type: 'debug',
            question: 'Виправте помилку в умові (замість порівняння використано присвоєння):',
            code: 'if (x = 10) { console.log("Рівно 10"); }',
            correct: 'if (x === 10) { console.log("Рівно 10"); }',
            altCorrect: 'if (x == 10) { console.log("Рівно 10"); }'
        },
        {
            type: 'debug',
            question: 'Виправте помилку в синтаксисі циклу while (забули дужки навколо умови):',
            code: 'while i < 5 { i++; }',
            correct: 'while (i < 5) { i++; }'
        },
        {
            type: 'code',
            question: 'Напишіть умовну конструкцію if: якщо змінна score більша за 50, виведіть у console.log("Здано").',
            placeholder: 'if (...) {\n  ...\n}',
            keywords: ['if', 'score', '>', '50', 'console.log']
        },
        {
            type: 'dnd',
            question: 'Встановіть відповідність між оператором та його призначенням:',
            pairs: [
                { left: '&&', right: 'Логічне І' },
                { left: '||', right: 'Логічне АБО' },
                { left: '!', right: 'Логічне НЕ' }
            ]
        }
    ],

    // ==========================================
    // 2. СЕРЕДНІЙ РІВЕНЬ (15 питань)
    // ==========================================
    medium: [
        {
            type: 'radio',
            question: 'Що виведе код: let x = 5; console.log(x > 3 ? "Так" : "Ні"); ?',
            options: ['Так', 'Ні', 'true', 'undefined'],
            correct: 'Так'
        },
        {
            type: 'radio',
            question: 'Скільки разів виконається тіло циклу: for (let i = 1; i <= 4; i++) ?',
            options: ['4 рази', '3 рази', '5 разів', 'Жодного разу'],
            correct: '4 рази'
        },
        {
            type: 'radio',
            question: 'Що станеться у конструкції switch, якщо забути написати break після відповідного case?',
            options: [
                'Виконається наступний блок case (провалювання)',
                'Виникне синтаксична помилка',
                'Цикл стане нескінченним',
                'Switch автоматично завершиться'
            ],
            correct: 'Виконається наступний блок case (провалювання)'
        },
        {
            type: 'radio',
            question: 'Який цикл найкраще підходить для перебору елементів масиву або символів рядка?',
            options: ['for...of', 'for...in', 'do...while', 'switch'],
            correct: 'for...of'
        },
        {
            type: 'radio',
            question: 'Що поверне вираз: false || "Привіт" || 100 ?',
            options: ['"Привіт"', 'false', '100', 'true'],
            correct: '"Привіт"'
        },
        {
            type: 'checkbox',
            question: 'Оберіть правильні твердження про тернарний оператор (умова ? вираз1 : вираз2):',
            options: [
                'Повертає значення і може бути присвоєний змінній',
                'Є скороченою формою запису if...else',
                'Може виконувати цикли всередині без функцій',
                'Складається з трьох операндів'
            ],
            correct: [
                'Повертає значення і може бути присвоєний змінній',
                'Є скороченою формою запису if...else',
                'Складається з трьох операндів'
            ]
        },
        {
            type: 'checkbox',
            question: 'Що може призвести до створення нескінченного циклу?',
            options: [
                'while (true) без оператора break усередині',
                'Відсутність зміни лічильника (i++) у циклі while',
                'Неправильний напрямок кроку (for (let i = 10; i > 0; i++))',
                'Використання оператора continue перед break'
            ],
            correct: [
                'while (true) без оператора break усередині',
                'Відсутність зміни лічильника (i++) у циклі while',
                'Неправильний напрямок кроку (for (let i = 10; i > 0; i++))'
            ]
        },
        {
            type: 'select',
            question: 'Який оператор повертає перший аргумент, якщо він не null і не undefined?',
            options: ['?? (оператор нульового злиття)', '|| (логічне АБО)', '&& (логічне І)', '?: (тернарний)'],
            correct: '?? (оператор нульового злиття)'
        },
        {
            type: 'select',
            question: 'Який цикл призначений для перебору перелічуваних властивостей (ключів) об’єкта?',
            options: ['for...in', 'for...of', 'while', 'do...while'],
            correct: 'for...in'
        },
        {
            type: 'fill',
            question: 'Заповніть пропуск у тернарному операторі:',
            code: 'const status = age >= 18 ___ "Дорослий" : "Дитина";',
            correct: '?'
        },
        {
            type: 'fill',
            question: 'Заповніть пропуск, щоб перебрати всі елементи масиву arr:',
            code: 'for (const item ___ arr) { console.log(item); }',
            correct: 'of'
        },
        {
            type: 'debug',
            question: 'Виправте помилку в конструкції switch (неправильне ключове слово для гілки за замовчуванням):',
            code: 'switch (day) { case 1: break; else: console.log("Інший день"); }',
            correct: 'switch (day) { case 1: break; default: console.log("Інший день"); }'
        },
        {
            type: 'debug',
            question: 'Виправте нескінченний цикл (лічильник зменшується замість збільшення):',
            code: 'for (let i = 0; i < 5; i--) { console.log(i); }',
            correct: 'for (let i = 0; i < 5; i++) { console.log(i); }'
        },
        {
            type: 'code',
            question: 'Напишіть цикл for, який виводить у console.log парні числа від 2 до 10 включно.',
            placeholder: 'for (let i = 2; ...; ...) {\n  ...\n}',
            keywords: ['for', 'i', '<=', '10', 'console.log']
        },
        {
            type: 'dnd',
            question: 'Встановіть відповідність між типом циклу та його особливістю:',
            pairs: [
                { left: 'while', right: 'Перевіряє умову перед кожною ітерацією' },
                { left: 'do...while', right: 'Перевіряє умову після виконання тіла' },
                { left: 'for...of', right: 'Перебирає значення ітерованих об’єктів' }
            ]
        }
    ],

    // ==========================================
    // 3. СКЛАДНИЙ РІВЕНЬ (15 питань)
    // ==========================================
    hard: [
        {
            type: 'radio',
            question: 'Що виведе код: let sum = 0; for (let i = 1; i <= 5; i++) { if (i % 2 === 0) continue; sum += i; } console.log(sum); ?',
            options: ['9', '6', '15', '10'],
            correct: '9'
        },
        {
            type: 'radio',
            question: 'Як вийти одразу із зовнішнього циклу, перебуваючи у вкладеному циклі?',
            options: [
                'Використати мітку (label) перед зовнішнім циклом і break labelName;',
                'Написати break break;',
                'Використати continue;',
                'У JavaScript це неможливо без функцій'
            ],
            correct: 'Використати мітку (label) перед зовнішнім циклом і break labelName;'
        },
        {
            type: 'radio',
            question: 'Що виведе код: let a = 0; console.log(a ?? 10, a || 10); ?',
            options: ['0 10', '10 10', '0 0', '10 0'],
            correct: '0 10'
        },
        {
            type: 'radio',
            question: 'Яке порівняння використовує конструкція switch...case при зіставленні значень?',
            options: [
                'Суворе порівняння (===)',
                'Несуворе порівняння (==)',
                'Порівняння через Object.is()',
                'Порівняння рядків після toString()'
            ],
            correct: 'Суворе порівняння (===)'
        },
        {
            type: 'radio',
            question: 'Що виведе код: let i = 3; while (i) { i--; } console.log(i); ?',
            options: ['0', '3', '-1', '1'],
            correct: '0'
        },
        {
            type: 'checkbox',
            question: 'Оберіть вирази, які обчисляться у true:',
            options: [
                'Boolean([])',
                'Boolean({})',
                'Boolean("0")',
                'Boolean(NaN)',
                'Boolean(undefined)'
            ],
            correct: ['Boolean([])', 'Boolean({})', 'Boolean("0")']
        },
        {
            type: 'checkbox',
            question: 'Які особливості має область видимості змінної лічильника в циклі for?',
            options: [
                'Змінна, оголошена через let, існує лише в межах циклу (блочна видимість)',
                'Для кожної ітерації з let створюється нова прив’язка змінної',
                'Змінна, оголошена через var, доступна за межами циклу в усій функції',
                'Змінну лічильника завжди можна оголошувати через const i = 0; i++'
            ],
            correct: [
                'Змінна, оголошена через let, існує лише в межах циклу (блочна видимість)',
                'Для кожної ітерації з let створюється нова прив’язка змінної',
                'Змінна, оголошена через var, доступна за межами циклу в усій функції'
            ]
        },
        {
            type: 'select',
            question: 'Який пріоритет має логічний оператор && порівняно з ||?',
            options: [
                'Вищий (&& виконується раніше за ||)',
                'Нижчий (|| виконується раніше за &&)',
                'Однаковий (виконуються зліва направо)',
                'Залежить від типів операндів'
            ],
            correct: 'Вищий (&& виконується раніше за ||)'
        },
        {
            type: 'select',
            question: 'Що відбудеться, якщо в умові циклу while записати while (i--), починаючи з i = 3?',
            options: [
                'Цикл виконається 3 рази (для значень 2, 1, 0 всередині тіла)',
                'Цикл виконається 4 рази',
                'Цикл не виконається жодного разу',
                'Виникне помилка ReferenceError'
            ],
            correct: 'Цикл виконається 3 рази (для значень 2, 1, 0 всередині тіла)'
        },
        {
            type: 'fill',
            question: 'Заповніть пропуск, щоб перервати зовнішній цикл із міткою outer:',
            code: 'outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j === 1) ___ outer; } }',
            correct: 'break'
        },
        {
            type: 'fill',
            question: 'Заповніть пропуск оператором нульового злиття, щоб підставити "Гість" тільки для null або undefined:',
            code: 'const displayName = user.name ___ "Гість";',
            correct: '??'
        },
        {
            type: 'debug',
            question: 'Виправте помилку з використанням const для лічильника циклу:',
            code: 'for (const i = 0; i < 3; i++) { console.log(i); }',
            correct: 'for (let i = 0; i < 3; i++) { console.log(i); }'
        },
        {
            type: 'debug',
            question: 'Виправте помилку пріоритету: потрібно, щоб A і B перевірялись разом із C через АБО, а потім усе множилось на D через І:',
            code: 'if (a || b && d) { run(); }',
            correct: 'if ((a || b) && d) { run(); }'
        },
        {
            type: 'code',
            question: 'Напишіть конструкцію switch для змінної role з гілками case "admin", case "user" та default.',
            placeholder: 'switch (role) {\n  case "admin":\n    break;\n  ...\n}',
            keywords: ['switch', 'role', 'case', 'break', 'default']
        },
        {
            type: 'dnd',
            question: 'Встановіть відповідність між виразом та його результатом:',
            pairs: [
                { left: '0 || 5', right: '5' },
                { left: '0 ?? 5', right: '0' },
                { left: '1 && 0 && 5', right: '0' }
            ]
        }
    ]
};