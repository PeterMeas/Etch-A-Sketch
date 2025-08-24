const container = document.querySelector('.container');
const selector = document.querySelector('.square');
const newGridBtn = document.querySelector('#newGridBtn');
let gridSize = 16;


buildGrid(gridSize);
randomColor();

function buildGrid() {
    let squareSize = 500 / gridSize;

    for (let i =0; i < gridSize * gridSize; i++) {
        const square = document.createElement('div');
        square.classList.add('square'); //
        square.style.width = squareSize + 'px';
        square.style.height = squareSize + 'px';
        container.appendChild(square);
    }
}

function randomColor() {
    const colors = [
        '#3f3f5a', // dark slate
        '#505072', // muted purple/blue
        '#2a2a3b', // deep background
        '#6c6c8c', // soft highlight
        '#7a7aa0', // lighter accent
        '#4e4e66'
    ];
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.addEventListener('mouseover', (e) => {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            e.target.style.backgroundColor = randomColor;
        })
    })
}

newGridBtn.addEventListener('click', () => {
    alert("Please enter a number between 1 and 100.");
    let userInput = prompt("Enter new grid size:");
    userInput = Number(userInput);
    if (userInput >= 1 && userInput <= 100) {
        gridSize = userInput;
        container.innerHTML = ""; //clear grid
        buildGrid(userInput);
        randomColor();
    }
});