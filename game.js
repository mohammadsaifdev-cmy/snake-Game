let board = document.querySelector(".board");
let startGameButton = document.querySelector(".btn");
let modal = document.querySelector(".modal");
let startGameModal = document.querySelector(".start-game");
let gameOverModal = document.querySelector(".game-over");
let restartButton = document.querySelector(".btn-restart");

let highScoreElement = document.querySelector("#high-score");
let scoreElement = document.querySelector("#score");
let timeElement = document.querySelector("#time");


let rows = Math.floor(board.clientHeight / 10);
let cols = Math.floor(board.clientWidth / 10);
let intervalId = null;
let timerIntervalId = null;

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = '00:00'

let snakeSpeed = 100;

highScoreElement.innerHTML = highScore;

let food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()* cols)};
let boxs = [];

let direction = "down";

let snake = [
    {x:2,y:4},{x:2,y:5},{x:2,y:6},{x:2,y:7},{x:2,y:8}
    ];


startGameButton.addEventListener("click", ()=>{
    modal.style.display = "none";
    setIntervalId = setInterval(()=>{
        render();
    }, snakeSpeed)

    timerIntervalId = setInterval(()=>{
        let [min, sec] = time.split(":").map(Number);

        if(sec === 59){
            min+=1;
            sec = 0;
        }
        else{
            sec+=1;
        }

        time = `${min}:${sec}`;
        timeElement.innerText = time;
    }, 1000)

});

restartButton.addEventListener("click", restartGame);

function restartGame(){

    boxs[`${food.x}-${food.y}`].classList.remove("food");
    // snake.forEach(segment =>{
    //     boxs[`${segment.x}-${segment.y}`].classList.remove("fill")
    // })


    score = 0;
    time = `00:00`;

    scoreElement.innerHTML = score;
    timeElement.innerHTML = time;
    highScoreElement.innerHTML = highScore;

    modal.style.display = "none";
    snake = [
    {x:2,y:4},{x:2,y:5},{x:2,y:6},{x:2,y:7},{x:2,y:8}
    ];
    food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()* cols)};
    setIntervalId = setInterval(() => {}, 150);
}


for(let row = 0; row < rows; row++){
    for(let col = 0; col < cols; col++){
        let box = document.createElement("div");
        box.classList.add("box");
        board.appendChild(box);
        boxs[`${row}-${col}`] = box;
    }
}

function render(){

    boxs[`${food.x}-${food.y}`].classList.add("food");
    let head = null;
    if(direction === "left"){
        head = {x: snake[0].x, y: snake[0].y-1}   
    }
    else if(direction === "right"){
        head = {x: snake[0].x, y: snake[0].y+1}
    }
    else if(direction === "up"){
        head = {x: snake[0].x-1, y: snake[0].y}
    }
    else if(direction === "down"){
        head = {x: snake[0].x+1, y: snake[0].y}
    }


    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
   
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        // clearInterval(intervalId);
    }

    

    if(head.x == food.x && head.y == food.y){
       
        boxs[`${food.x}-${food.y}`].classList.remove("food");
        food = {x: Math.floor(Math.random()* rows), y: Math.floor(Math.random()* cols)};
        snake.unshift(head);
        score += 10;
        scoreElement.innerHTML = score;

        if(score > highScore){
            highScore = score;
            localStorage.setItem("highScore", highScore.toString())
        }
    }


    snake.forEach(segment=>{
        boxs[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment =>{
        boxs[`${segment.x}-${segment.y}`].classList.add("fill");

    });
}









addEventListener("keydown", (e)=>{
    if(e.key == "ArrowUp"){
        direction = "up";
    }
    else if(e.key == "ArrowDown"){
        direction = "down"
    }
    else if(e.key == "ArrowRight"){
        direction = "right";
    }
    else if (e.key == "ArrowLeft"){
        direction = "left";
    }
})