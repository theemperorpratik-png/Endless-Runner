//learned this canva stuff from chris courses and watching few game tutorials
//im using commits so i dont get brainjammed by js and im new to it
const canvas = document.getElementById("gameCanvasBoard");
//to draw ctx means pencil and canvas means paper
const ctx = canvas.getContext("2d");
//some useful variable to have
let runState = true
let score = 0
//now lets think vertically i need to add jumping and stuff
let velocityY = 0

let gravity = 0.8

let jumping = false
//creating player object
let player = {

    x:100,

    y:300,

    width:50,

    height:70,

    color:"black"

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
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    )
    //gravity existing mechanism got help from chatgpts ahh
    velocityY += gravity
    player.y += velocityY
    if(player.y >= 300) {
        player.y = 300
        velocityY = 0
        jumping = false
    }
    drawPlayer()
    //this is key it runs gameloop after every frame drawn
    requestAnimationFrame(gameLoop)
}
gameLoop()
//keyboard contorls
document.addEventListener("keydown",function(event){
    if(event.code === "Space" && jumping === false){
        velocityY = -15
        jumping = true
    }
})


