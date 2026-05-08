const body = document.body;
const toggleBtn = document.getElementById('toggleBtn');
const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');

let currentInput = "";

// 1. Fungsi Ganti Tema
toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    toggleBtn.innerText = body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// 2. Tambah Karakter ke Layar
function append(char) {
    // Menghapus '0' di awal jika mulai mengetik
    if (currentInput === "0" && char !== ".") {
        currentInput = char;
    } else {
        currentInput += char;
    }
    updateDisplay();
}

// 3. Hapus Semua (AC)
function clearAll() {
    currentInput = "";
    resultDisplay.innerText = "";
    expressionDisplay.innerText = "0";
}

// 4. Fitur Plus/Minus
function toggleSign() {
    if (currentInput !== "") {
        if (currentInput.startsWith("-")) {
            currentInput = currentInput.substring(1);
        } else {
            currentInput = "-" + currentInput;
        }
        updateDisplay();
    }
}

// 5. Update Tampilan Visual
function updateDisplay() {
    // Menampilkan simbol perkalian dan pembagian yang cantik
    let visualInput = currentInput.replace(/\*/g, '×').replace(/\//g, '÷');
    expressionDisplay.innerText = visualInput || "0";
}

// 6. Hitung Hasil
function calculate() {
    try {
        // Mengubah % menjadi /100 untuk perhitungan
        let formula = currentInput.replace(/%/g, '/100');
        
        // Melakukan kalkulasi
        let finalResult = eval(formula);

        // Menampilkan hasil (batasi desimal jika terlalu panjang)
        resultDisplay.innerText = Number.isInteger(finalResult) ? 
                                  finalResult : finalResult.toFixed(4);
    } catch (error) {
        resultDisplay.innerText = "Error";
    }
}