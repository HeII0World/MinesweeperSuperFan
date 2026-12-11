// Sounds
const bombBlow = new Audio("sounds/mineSweeperBomb.mp3");
const bombImg = new Image();
bombImg.src = "images/sweeperBomb.png";

const flagImg = new Image();
flagImg.src = "images/sweeperFlag.png";

//On start up
const board = document.querySelector(".board");

const cellAmmount = [100, 256, 625];

const difficulty = ["easy", "medium", "hard"];
const mineAmmount = [10, 30, 62];
let cells = [];
let mines = [];
let difNum = 0;

let bombsPlaced = false;

function mineSpawn() {
  for (let i = 0; i < mineAmmount[difNum]; i++) {
    let m = Math.floor(Math.random() * cellAmmount[difNum]);

    // Anti dupe WIP
    /*   if (mines.includes("cellID" + m)) {
        m = Math.floor(Math.random() * cellAmmount[difNum]);
    
      } */

    document.getElementById(cells[m]).setAttribute("class", "dark-grey cell ");

    mines.push(cells[m]);
  }
  // cells[50].setAttribute("class", "dark-grey cell");
}

function fillBoard() {
  board.setAttribute("class", "dark-grey board " + difficulty[difNum]);
  let cellNum = 0;
  //console.log("print");

  for (let i = 0; i < cellAmmount[difNum]; i++) {
    const cell = document.createElement("button");
    cell.classList.add("cell");

    cell.classList.add("unchecked-grey");
    board.appendChild(cell);
    cellNum = cellNum + 1;
    cell.id = "cellID" + cellNum;
    //console.log(cell.id);
    cell.onclick = clearCell;
    cell.oncontextmenu = flagCell;
    cells.push(cell.id);
  }
  mineSpawn();
}

fillBoard();

function clearBoard() {
  board.innerHTML = "";
  cells = [];
  mines = [];
  fillBoard();
  bombsPlaced == false;
}

function changeDifficulty() {
  difNum = difNum + 1;

  if (difNum >= 3) {
    difNum = 0;
  }
  clearBoard();
}
function clearCell() {
  
  function freezeBoard() {
    for (let i = 0; i < cellAmmount[difNum]; i++) {
      document.getElementById(cells[i]).onclick = null;
      document.getElementById(cells[i]).oncontextmenu = null;
    }
  }

  const image = this.querySelector("img");
  if (image) {
    image.remove();
  }

  this.classList.add("grey");
  this.classList.remove("red");
  for (let i = 0; i < mines.length; i++) {
    if (mines[i] === this.id) {
      console.log("game end");
      bombBlow.play();

      for (let j = 0; j < mines.length; j++) {
        document.getElementById(mines[j]).classList.add("red");
        document.getElementById(mines[j]).classList.remove("dark-grey");
        document.getElementById(mines[j]).classList.remove("grey");

        const bomb = document.createElement("img");
        bomb.src = bombImg.src;
        document.getElementById(mines[j]).appendChild(bomb);
      }
      freezeBoard();
    }
  }
}

function flagCell() {
  console.log("working");
  event.preventDefault();
  /*if (mines.includes(this.id)) {
    this.classList.toggle("green");

    this.classList.toggle("dark-grey");
  

  }
  else {
  
*/

  const image = this.querySelector("img");

  if (image) {
    image.remove();
  } else if (this.classList.contains("grey")) {
  } else {
    const flag = document.createElement("img");
    flag.src = flagImg.src;
    this.appendChild(flag);
  }
}
