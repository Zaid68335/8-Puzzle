class PuzzleBoard {
    constructor(containerId, controls) {
        console.log("Initializing PuzzleBoard for", containerId);
        this.state = [1, 2, 3, 4, 5, 6, 7, 8, 0];
        this.shuffle(this.state);
        this.grid = document.getElementById(containerId);
        this.controls = controls;
        this.renderGrid();
    }

    shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    renderGrid() {
        this.grid.innerHTML = "";

        this.state.forEach(value => {
            const tile = document.createElement("div");
            tile.className = "tile";

            if (value === 0) {
                tile.classList.add("empty");
                tile.innerText = "Move Me";
            } else {
                tile.innerText = value;
            }

           this.grid.appendChild(tile);
        });
    }

    // ---- MOVE LOGIC ----
    applyMove(direction) {
        const zero = this.state.indexOf(0);

        if (direction === "left" && zero % 3 > 0)
            [this.state[zero], this.state[zero - 1]] = [this.state[zero - 1], this.state[zero]];

        if (direction === "right" && zero % 3 < 2)
            [this.state[zero], this.state[zero + 1]] = [this.state[zero + 1], this.state[zero]];

        if (direction === "up" && zero >= 3)
            [this.state[zero], this.state[zero - 3]] = [this.state[zero - 3], this.state[zero]];

        if (direction === "down" && zero < 6)
            [this.state[zero], this.state[zero + 3]] = [this.state[zero + 3], this.state[zero]];

        this.renderGrid();
        this.checkWin();
    }

// ---- WIN CHECK ----
 checkWin() {
    const goal = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    if (this.state.every((v, i) => v === goal[i])) {
        setTimeout(() => alert("🎉 Puzzle Solved!"), 100);
    }
}
handleKey(key) {
    if (this.controls[key]) {
        this.applyMove(this.controls[key]);
}
}
}
// ---- START GAME ----
const puzzle1 = new PuzzleBoard("grid1", {
    a: "left",
    d: "right",
    w: "up",
    s: "down"
});
const puzzle2 = new PuzzleBoard("grid2", {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down"
});
document.addEventListener("keydown", e => {
    puzzle1.handleKey(e.key);
    puzzle2.handleKey(e.key);
});

