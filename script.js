// ================== ДЕМО 1: ПИКСЕЛЬНЫЙ РЕДАКТОР ==================
const GRID_SIZE = 5;
let pixelMatrix = [];

function createPixelGrid() {
    const container = document.getElementById('pixel-demo');
    if (!container) return;
    container.innerHTML = '';
    
    const table = document.createElement('table');
    table.className = 'pixel-grid';
    
    pixelMatrix = [];
    
    for (let row = 0; row < GRID_SIZE; row++) {
        pixelMatrix[row] = [];
        const tr = document.createElement('tr');
        
        for (let col = 0; col < GRID_SIZE; col++) {
            pixelMatrix[row][col] = 0;
            
            const td = document.createElement('td');
            td.dataset.row = row;
            td.dataset.col = col;
            td.addEventListener('click', togglePixel);
            
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    
    container.appendChild(table);
    updateMatrixView();
}

function togglePixel(event) {
    const row = event.target.dataset.row;
    const col = event.target.dataset.col;
    
    pixelMatrix[row][col] = pixelMatrix[row][col] === 0 ? 1 : 0;
    
    event.target.style.backgroundColor = pixelMatrix[row][col] === 1 ? '#00ff88' : '#222';
    
    updateMatrixView();
}

function updateMatrixView() {
    let matrixText = 'Матрица ' + GRID_SIZE + 'x' + GRID_SIZE + ':\n';
    
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            matrixText += pixelMatrix[row][col] + ' ';
        }
        matrixText += '\n';
    }
    
    let matrixDiv = document.getElementById('matrix-view');
    if (!matrixDiv) {
        matrixDiv = document.createElement('pre');
        matrixDiv.id = 'matrix-view';
        matrixDiv.className = 'matrix-view';
        document.getElementById('pixel-demo').appendChild(matrixDiv);
    }
    matrixDiv.textContent = matrixText;
}

function resetPixels() {
    createPixelGrid();
}

// ================== ДЕМО 2: ЭКОНОМИЧЕСКИЙ КАЛЬКУЛЯТОР ==================
function initEconomyDemo() {
    const container = document.getElementById('economy-demo');
    if (!container) return;
    
    container.innerHTML = '<div class="economy-calc"><h4>Расчет затрат производства</h4><div class="input-group"><label>Стулья (шт): <input type="number" id="chairs" value="20"></label><label>Столы (шт): <input type="number" id="tables" value="10"></label></div><div class="input-group"><label>Дерево на стул (кг): <input type="number" id="wood-chair" value="5"></label><label>Дерево на стол (кг): <input type="number" id="wood-table" value="10"></label></div><button onclick="calculateCost()" class="btn-small">Рассчитать</button><div id="result" class="result"></div></div>';
}
function calculateCost() {
    const chairs = parseInt(document.getElementById('chairs').value) || 0;
    const tables = parseInt(document.getElementById('tables').value) || 0;
    const woodPerChair = parseInt(document.getElementById('wood-chair').value) || 0;
    const woodPerTable = parseInt(document.getElementById('wood-table').value) || 0;
    
    const totalWood = woodPerChair * chairs + woodPerTable * tables;
    
    const resultDiv = document.getElementById('result');
    if (resultDiv) {
        resultDiv.innerHTML = '<strong>Матрица затрат:</strong> [' + woodPerChair + ', ' + woodPerTable + ']<br><strong>Матрица плана:</strong> [' + chairs + ', ' + tables + ']<br><strong>Общее дерево:</strong> ' + totalWood + ' кг<br><em>Формула: ' + woodPerChair + '×' + chairs + ' + ' + woodPerTable + '×' + tables + ' = ' + totalWood + '</em>';
    }
}

// ================== ДЕМО 3: ШИФРОВАНИЕ ==================
function initCryptoDemo() {
    const container = document.getElementById('crypto-demo');
    if (!container) return;
    
    container.innerHTML = '<div class="crypto-demo"><h4>Шифрование сообщения</h4><input type="text" id="message" placeholder="Введите слово (только буквы)" value="ABC"><button onclick="encryptMessage()" class="btn-small">Зашифровать</button><div id="crypto-result" class="result"></div></div>';
}
function encryptMessage() {
    const messageInput = document.getElementById('message');
    if (!messageInput) return;
    
    let message = messageInput.value.toUpperCase().trim();
    if (message === '') message = 'АБВ'; // Значение по умолчанию
    
    const keyMatrix = [[1, 2], [3, 4]];
    
    // Преобразуем буквы в числа (поддержка русского и английского)
    let numbers = [];
    for (let char of message) {
        let code = char.charCodeAt(0);
        
        // Русские буквы (А=1040, Я=1071)
        if (code >= 1040 && code <= 1071) {
            numbers.push(code - 1039); // А=1, Б=2, ... Я=32
        }
        // Английские буквы (A=65, Z=90)
        else if (code >= 65 && code <= 90) {
            numbers.push(code - 64); // A=1, B=2, ... Z=26
        }
        // Если не буква - пропускаем
    }
    
    // Если ни одной буквы не нашли
    if (numbers.length === 0) {
        numbers = [1, 2, 3]; // А, Б, В для примера
        message = "АБВ";
    }
    
    // Если нечётное количество, добавляем 0
    if (numbers.length % 2 !== 0) numbers.push(0);
    
    // Шифрование умножением на матрицу 2×2
    let encrypted = [];
    for (let i = 0; i < numbers.length; i += 2) {
        const a = numbers[i];
        const b = numbers[i + 1] || 0;
        encrypted.push(keyMatrix[0][0] * a + keyMatrix[0][1] * b);
        encrypted.push(keyMatrix[1][0] * a + keyMatrix[1][1] * b);
    }
    
    // Показываем результат
    const resultDiv = document.getElementById('crypto-result');
    if (resultDiv) {
        resultDiv.innerHTML = `
            <strong>Исходное:</strong> ${message} → [${numbers.join(', ')}]

            <strong>Ключ-матрица:</strong> [[${keyMatrix[0][0]}, ${keyMatrix[0][1]}], [${keyMatrix[1][0]}, ${keyMatrix[1][1]}]]

            <strong>Шифр:</strong> [${encrypted.join(', ')}]
        `;
    }
}

// ================== ЗАПУСК ==================
window.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружается...');
    createPixelGrid();
    initEconomyDemo();
    initCryptoDemo();
});