//learned this canva stuff from chris courses and watching few game tutorials
//im using commits so i dont get brainjammed by js and im new to it
const canvas = document.getElementById("gameCanvasBoard");
//to draw ctx means pencil and canvas means paper
const ctx = canvas.getContext("2d");
//some useful variable to have
const scoreEl = document.getElementById("score")
let runState = true
let score = 0
let groundX = 0
let gameSpeed = 5
let obstacles = []
//now lets think vertically i need to add jumping and stuff
let velocityY = 0
let gravity = 0.8
let jumping = false
//creating player object
let player = {

    x: 100,

    y: 300,

    width: 50,

    height: 70,

    color: "black"

}
//now for creeating obstacles(to store in the arr)
function createObstacle() {
    return {
        x: canvas.width,
        y: 330,
        width: 35,
        height: 40,
        speed: gameSpeed
    }
}

//now i need to write an function to draw player using canvas stuff
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    )
}
//now i need a gameloop function to request animation and stuff
function gameLoop() {
    //first checking if player is out and collision has happened
    if (!runState) {
        ctx.fillStyle = "black"
        ctx.font = "48px Arial"
        ctx.fillText(
            "GAME OVER",
            300,
            180
        )
        return
    }
    //calling em functions
    drawBackground()
    drawGround()
    updateObstacles()
    drawObstacles()
    //checking collision with every obstacle
    obstacles.forEach(obstacle => {
        if (checkCollision(player, obstacle)) {
            runState = false;
        }
    })
    //gravity existing mechanism got help from chatgpts ahh
    velocityY += gravity
    player.y += velocityY
    if (player.y >= 300) {
        player.y = 300
        velocityY = 0
        jumping = false
    }
    //moving illusion
    groundX -= gameSpeed
    if (groundX <= -50) {
        groundX = 0
    }
    //adding score
    score += 1
    scoreEl.textContent = score
    drawPlayer()
    //this is key it runs gameloop after every frame drawn
    requestAnimationFrame(gameLoop)
}
//adding timely obstacle to the obstacle arr
setInterval(() => {
    obstacles.push(createObstacle());
}, 1800);
gameLoop()
//keyboard contorls
document.addEventListener("keydown", function (event) {
    if (event.code === "Space" && jumping === false) {
        velocityY = -15
        jumping = true
    }
})
//now i need function to create illusion of moving background and ground
function drawGround() {
    ctx.fillStyle = "green"
    ctx.fillRect(
        0, 370, canvas.width,
        30
    )
}
function drawBackground() {
    ctx.fillStyle = "#87CEEB"
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    )
}
//drawing obstacle
function drawObstacles() {
    ctx.fillStyle = "brown"
    obstacles.forEach(obstacle => {
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        )
    })
}
//for moving the goddamn obstacle
function updateObstacles() {
    obstacles = obstacles.filter(obstacle => {
        obstacle.x -= obstacle.speed
        return obstacle.x + obstacle.width > 0
    })
}
// for collision detection
// Axis-Aligned Bounding Box (AABB)
function checkCollision(player, obstacle) {
    return (
        player.x < obstacle.x + obstacle.width &&
        player.x + player.width > obstacle.x &&
        player.y < obstacle.y + obstacle.height &&
        player.y + player.height > obstacle.y
    )
}
//for restarting game
document.addEventListener("keydown", (event) => {
    if (event.code === "KeyR" && !runState) {
        location.reload()
    }
})




