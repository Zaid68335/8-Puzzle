console.log("Frontend script loaded");
const grid = document.getElementById('grid');
const size = 3; // 3x3 grid for 8 puzzle

function createGrid() {
    for (let i = 0; i < size * size; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.id = `tile-${i}`;
        tile.innerText = i === 0 ? '' : i;
        grid.appendChild(tile);
    
}
}
async function sendMove(move) {
    const response = await fetch('/move', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            state: [1, 2, 3, 4, 5, 6, 7, 8, 0],
            move: move
        })
    });
    const data = await response.json();
    console.log("Move result:", data);
}
createGrid();
document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp") {
        sendMove('up');
    } else if (event.key === "ArrowDown") {
        sendMove('down');
    } else if (event.key === "ArrowLeft") {
        sendMove('left');
    } else if (event.key === "ArrowRight") {
        sendMove('right');
    }
});
// document.getElementById('move-up').addEventListener('click', () => sendMove('up'));
// document.getElementById('move-down').addEventListener('click', () => sendMove('down'));
// document.getElementById('move-left').addEventListener('click', () => sendMove('left'));
// document.getElementById('move-right').addEventListener('click', () => sendMove('right'));
