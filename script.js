// Создаем массив с 30 случайными числами от 0 до 99
const scores = [];
for (let i = 0; i < 30; i++) {
    scores.push(Math.floor(Math.random() * 100));
}

// Получаем контейнер для таблицы
const tableContainer = document.getElementById('table-container');

// Создаем таблицу 5x6 программно
const table = document.createElement('table');
for (let row = 0; row < 5; row++) {
    const tr = document.createElement('tr');
    for (let col = 0; col < 6; col++) {
        const td = document.createElement('td');
        const score = scores[row * 6 + col];
        td.textContent = score;
        // Если балл >= 50, зеленый; иначе красный
        if (score >= 50) {
            td.style.backgroundColor = 'green';
        } else {
            td.style.backgroundColor = 'red';
        }
        tr.appendChild(td);
    }
    table.appendChild(tr);
}

// Добавляем таблицу в контейнер
tableContainer.appendChild(table);
