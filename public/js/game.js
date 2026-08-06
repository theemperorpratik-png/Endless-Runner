//learned this canva stuff from chris courses and watching few game tutorials
//im using commits so i dont get brainjammed by js and im new to it
const canvas = document.getElementById("gameCanvasBoard");
//to draw ctx means pencil and canvas means paper
const ctx = canvas.getContext("2d");
//some useful variable to have
const scoreEl = document.getElementById("score")
const coinsEl = document.getElementById("coins")
// let runState = true (not very applicable) so:
let gameState = "menu" // menu, playing, paused, gameover
let highScore = 0
let score = 0
let groundX = 0
let gameSpeed = 4
let obstacles = []
let coins = []
let totalCoins = 0
//now adding different platforms
let platforms = [
    {
        x: 1000,
        y: 280,
        width: 180,
        height: 20
    },
    {
        x: 140,
        y: 230,
        width: 180,
        height:20
    },
    {
        x: 1800,
        y: 310,
        width: 200,
        height: 20
    }
]
//countdown
let countdown = 3
//loading images
const runnerImage = new Image()
runnerImage.src = "/images/runner.png"
const rockImage = new Image()
rockImage.src = "/images/rock.png"
const coinImage = new Image()
coinImage.src = "/images/coin.png"
const backgroundImage = new Image()
backgroundImage.src = "/images/background.png"
const groundImage = new Image()
groundImage.src = "/images/ground.png"
//jump button for mobile
const jumpBtn = document.getElementById("jumpBtn");
//now lets think vertically i need to add jumping and stuff
let velocityY = 0
let gravity = 0.7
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
    ctx.drawImage(
        runnerImage,
        player.x,
        player.y,
        player.width,
        player.height
    )
}
//now i need a gameloop function to request animation and stuff
function gameLoop() {
    if (gameState === "menu") {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
        ctx.textAlign = "center";
        ctx.fillStyle = "white";
        ctx.font = "40px Arial";
        ctx.fillText(
            "ENDLESS RUNNER",
            canvas.width / 2,
            120
        );
        ctx.font = "24px Arial";
        ctx.fillText(
            "Press Enter to Start",
            canvas.width / 2,
            220
        );
        ctx.textAlign = "left";
        requestAnimationFrame(gameLoop)
        return
    }
    if (gameState === "paused") {
        ctx.fillStyle = "rgba(0,0,0,0.5)"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = "white"
        ctx.font = "40px Arial"
        ctx.fillText("PAUSED", 340, 200)
        requestAnimationFrame(gameLoop)
        return
    }
    //improving game over
    if(gameState === "gameover") {
        ctx.fillStyle = "rgba(0,0,0,0.7)"
        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        )
        ctx.fillStyle="white"
        ctx.font = "50px Arial"
        ctx.fillText(
            "GAME OVER",
            300,
            150
        )
        ctx.font="25px Arial"
        ctx.fillText(
            "Score: "+score,
            380,
            210
        )
        ctx.fillText(
            "Press R to Restart",
            320,
            260
        )
        return
    }
    //calling em functions
    drawBackground()
    drawGround()
    updateObstacles()
    drawObstacles()
    updateCoins()
    drawCoins()
    //checking collision with every obstacle
    obstacles.forEach(obstacle => {
        if (checkCollision(player, obstacle)) {
            gameState = "gameover"
            if (score > highScore) {
                highScore = score
            }
            saveScore()
        }
    })
    //now for coin collison(took help from ai)
    coins.forEach((coin, index) => {
        if (
            player.x < coin.x + 24 &&
            player.x + player.width > coin.x &&
            player.y < coin.y + 24 &&
            player.y + player.height > coin.y
        ) {
            totalCoins++
            coins.splice(index, 1)
        }
    })
    coinsEl.textContent = totalCoins
    //gravity existing mechanism
    velocityY += gravity
    player.y += velocityY
    if (player.y >= 300) {
        player.y = 300
        velocityY = 0
        jumping = false
    }
    // platforms.forEach(platform=>{
    //     if(
    //     player.x < platform.x + platform.width &&

    //     player.x + player.width > platform.x &&

    //     player.y + player.height >= platform.y &&

    //     player.y + player.height <= platform.y + platform.height &&

    //     velocityY >= 0
    //     ){

    //     player.y = platform.y - player.height

    //     velocityY = 0

    //     jumping = false

    // }
    // })
    //moving illusion
    groundX -= gameSpeed
    if (groundX <= -50) {
        groundX = 0
    }
    gameSpeed += 0.0005;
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
    // Start game
    if (event.code === "Enter" && gameState === "menu") {
        gameState="playing"
    }
    // Jump
    if (event.code === "Space" && gameState === "playing" && jumping === false) {
        velocityY = -15
        jumping = true
    }
    // to Pause
    if (event.code === "KeyP") {
        if (gameState === "playing") {
            gameState = "paused"
        }
        else if (gameState === "paused") {
            gameState = "playing"
        }
    }
    //to Restart
    if (event.code === "KeyR" && gameState === "gameover") {

        location.reload()
    }


});
//now i need function to create illusion of moving background and ground
function drawGround() {
    ctx.fillStyle = "green"
    ctx.drawImage(
        groundImage,
        0,
        370,
        canvas.width,
        30
    )
}
//drawing platforms (this is added a lot later so i need to work a bit)
function drawPlatforms() {
    platforms.forEach(platform=>{
        ctx.fillStyle = "brown"
        ctx.fillRect(
            platform.x,
            platform.y,
            platform.width,
            platform.height
        )
    })
}
//updating platforms
// function updatePlatforms(){
//     platforms = platforms.filter(platform => {
//         platform.x -= gameSpeed
//         return platform.x + platform.width > 0
//     })
// } i wont add this maybe later as a update but a lot complacations started to be involved which im not ready for 
function drawBackground() {
    ctx.drawImage(
        backgroundImage,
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
        ctx.drawImage(
            rockImage,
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
//for creating coin
function createCoin() {
    return {
        x: canvas.width,
        y: Math.random() * 150 + 120,
        radius: 12,
        speed: gameSpeed
    }
}
//spawinning coins
setInterval(() => {
    coins.push(createCoin());
}, 2500);
//drawing coin
function drawCoins() {
    coins.forEach(coin => {
        ctx.drawImage(
            coinImage,
            coin.x,
            coin.y,
            24,
            24
        )
    })
}
//updating coins
function updateCoins() {
    coins = coins.filter(coin => {
        coin.x -= coin.speed;
        return coin.x > -30;
    })
}
//mobile controls
function jump() {
    if (gameState === "playing" && !jumping) {
        velocityY = -15
        jumping = true
    }
}
jumpBtn.addEventListener("touchstart", function(e) {
    e.preventDefault()
    jump()
})
jumpBtn.addEventListener("click", jump)
//
// function startCountdown(){
//     let timer = setInterval(()=>{
//         countdown--;
//         if(countdown <= 0){
//             clearInterval(timer);
//             gameState="playing";
//         }
//     },1000)
// }
//to save score in database
async function saveScore() {
    await fetch("/game/save-score",{
        method: "POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify({
        score:score,
        coins:totalCoins
    })
    }
    
)
}





