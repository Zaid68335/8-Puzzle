// console.log("Frontend script loaded");
// const grid = document.getElementById('grid');
// const size = 3; // 3x3 grid for 8 puzzle

// function createGrid() {
//     state.array.forEach(element => {
//         const tile = document.createElement('div');
//         tile.className = 'tile';
//         tile.id = `tile-${i}`;
//         tile.innerText = i;

//         grid.appendChild(tile);

//     }); 
// }

// function make_move(state, move)
// {
//     let new_state = state.slice();
//     let empty_index = new_state.indexOf(0);
//     if (move == "up" && empty_index > 2){
//         new_state[empty_index], new_state[empty_index - 3] = new_state[empty_index - 3], new_state[empty_index];
//     }
//     else if (move == "down" && empty_index < 6){
//         new_state[empty_index], new_state[empty_index + 3] = new_state[empty_index + 3], new_state[empty_index];
//     }
//     else if (move == "left" && empty_index % 3 != 0){
//         new_state[empty_index], new_state[empty_index - 1] = new_state[empty_index - 1], new_state[empty_index];
//     }
//     else if (move == "right" && empty_index % 3 != 2){
//         new_state[empty_index], new_state[empty_index + 1] = new_state[empty_index + 1], new_state[empty_index];
//     }
//     return new_state;
// }

// function play_game() {
//     let state = [1, 2, 3, 4, 5, 6, 7, 8, 0];
//     document.addEventListener("keydown", function(event) {
//         let move = null;
//         if (event.key === "ArrowUp"|| event.key === "w") {
//             move = 'up';
//         } else if (event.key === "ArrowDown" || event.key === "s") {
//             move = 'down';
//         } else if (event.key === "ArrowLeft" || event.key === "a") {
//             move = 'left';
//         } else if (event.key === "ArrowRight" || event.key === "d") {
//             move = 'right';
//         }
//         // if (move) {
//         //     updateGrid(state, move);
//         // }
//         console.log("Move made:", move);
//     });
// }
// createGrid();
// play_game();

// ---- GAME STATE ----
let state = [1, 2, 3, 4, 5, 6, 7, 8, 0];
shuffle(state);

function shuffle(array) {   
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

const grid = document.getElementById("grid");

// ---- RENDER FUNCTION ----
function renderGrid() {
    grid.innerHTML = "";

    state.forEach(value => {
        const tile = document.createElement("div");
        tile.className = "tile";

        if (value === 0) {
            tile.classList.add("empty");
            tile.innerText = "Move Me";
        } else {
            tile.innerText = value;
        }

        grid.appendChild(tile);
    });
}

// ---- MOVE LOGIC ----
function applyMove1(move) {
    const zero = state.indexOf(0);

    if (move === "left" && zero % 3 > 0)
        [state[zero], state[zero - 1]] = [state[zero - 1], state[zero]];

    if (move === "right" && zero % 3 < 2)
        [state[zero], state[zero + 1]] = [state[zero + 1], state[zero]];

    if (move === "up" && zero >= 3)
        [state[zero], state[zero - 3]] = [state[zero - 3], state[zero]];

    if (move === "down" && zero < 6)
        [state[zero], state[zero + 3]] = [state[zero + 3], state[zero]];

    renderGrid();
    checkWin();
}

// ---- KEYBOARD LISTENER ----
document.addEventListener("keydown", e => {
    if (e.key.startsWith("Arrow")) e.preventDefault();

    if (e.key === "ArrowLeft" || e.key === "a") applyMove1("left");
    if (e.key === "ArrowRight" || e.key === "d") applyMove1("right");
    if (e.key === "ArrowUp" || e.key === "w") applyMove1("up");
    if (e.key === "ArrowDown" || e.key === "s") applyMove1("down");
});

// ---- WIN CHECK ----
function checkWin() {
    const goal = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    if (state.every((v, i) => v === goal[i])) {
        setTimeout(() => alert("🎉 Puzzle Solved!"), 100);
    }
}

// ---- START GAME ----
renderGrid();