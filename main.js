const generateBtn = document.getElementById('generate-btn');
const numbersDisplay = document.querySelector('.numbers-display');
const themeToggle = document.getElementById('theme-toggle');

// Theme toggle logic
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.body.classList.add(currentTheme);
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    let theme = 'light-mode';
    if (document.body.classList.contains('dark-mode')) {
        theme = 'dark-mode';
    }
    localStorage.setItem('theme', theme);
});

// Lotto number generation logic
generateBtn.addEventListener('click', () => {
    numbersDisplay.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    for (const number of [...numbers].sort((a, b) => a - b)) {
        const circle = document.createElement('div');
        circle.classList.add('number');
        let color;
        if (number <= 10) {
            color = 'goldenrod';
        } else if (number <= 20) {
            color = 'blue';
        } else if (number <= 30) {
            color = 'red';
        } else if (number <= 40) {
            color = 'grey';
        } else {
            color = 'green';
        }
        circle.style.backgroundColor = color;
        circle.textContent = number;
        numbersDisplay.appendChild(circle);
    }
});
