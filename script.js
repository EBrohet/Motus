const buttons = document.querySelector(".buttons");
const board = document.querySelector(".board");
const p = document.querySelector(".end");
const btnNext = document.querySelector(".btn-next");
const set = document.querySelector(".set");

const rows = 10;
const cols = 8;

const getCells = () => {
    const cells = [];
    for (let i = 0; i < rows; i++) {
        const btn = document.createElement("button");
        btn.classList.add("btn");
        btn.classList.add(`btn${i+1}`);
        buttons.appendChild(btn);
        for (let j = 0; j < cols; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.classList.add(`cell${i+1},${j+1}`);
            board.appendChild(cell);
            const input = document.createElement("input");
            input.setAttribute("type", "text");
            input.classList.add("input");
            input.classList.add(`row${i+1}col${j+1}`);
            cell.appendChild(input);
            cells.push(cell);
        }
    }
    return cells;
}

const cells = getCells();

const getRow = (ind) => {
    const letters = [];
    for (let j = 0; j < cols; j++) {
        const row = document.querySelector(`.row${ind+1}col${j+1}`);
        row.addEventListener("blur", e => {
            e.preventDefault();
            if (row.value !== "") {
                letters.push(row.value.toUpperCase());
            }
        })
    }
    return letters;
}

const res = await fetch('/list.json');
const data = await res.json();

const getWords = (data) => {
    console.log(data);
    const words = data.map(word => word.mot);
    return words;
}

const words = getWords(data);

const guessWord = () => {
    const randomIndex = Math.floor(words.length * Math.random());
    return words[randomIndex];        
}

const win = document.createElement("p");
set.appendChild(win);
const wordsInGame = [];

const game = () => {
    btnNext.classList.add("hidden");
    win.innerText = "";
    const input = document.querySelectorAll(".input");
    input.forEach(el => {
        el.classList.add("grey");
        el.classList.remove("red");
        el.classList.remove("orange");
        el.value = "";
    })

    const guessWords = guessWord();
    if (wordsInGame.find(word => word === guessWords)) {
        guessWord();
    } else {
        const letters = [];
        wordsInGame.push(guessWords);
        console.log(wordsInGame);
        for (let letter of guessWords) {
            letters.push(letter);
        }

        for (let ind = 0; ind < rows; ind++) {
            const word = getRow(ind);
            const btn = document.querySelector(`.btn${ind+1}`);
            const lastBtn = document.querySelector(`.btn${rows}`);
            btn.classList.add("green");
            btn.addEventListener("click", () => {
                for (let j = 0; j < cols; j++) {
                    const line = document.querySelector(`.row${ind+1}col${j+1}`);
                    line.classList.remove("grey");
                    if (word.length === 8) {
                        console.log(word);
                        console.log(letters);
                        if (word[j] === letters[j]) {
                            line.classList.add("red");
                        } else if (letters.find(el => el === word[j])) {
                            line.classList.add("orange");
                        }   
                    }   
                }
                btn.classList.remove("green");
                if (word.join("") === letters.join("")) {
                    btnNext.classList.toggle("hidden");
                    win.innerText = "La manche est gagnée";
                }
            })
            lastBtn.addEventListener("click", () => {
                if (word.join("") !== letters.join("")) {
                    btnNext.classList.remove("hidden");
                    win.innerText = `La manche est perdue. Le mot était : ${letters.join("")}`;
                }
            })   
        }
    }
    if (wordsInGame.length === 11 || wordsInGame.length === words.length) {
        p.innerText = "Le jeu est terminé";
    }
}
game();

btnNext.addEventListener("click", game);