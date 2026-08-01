const express = require("express")

const app = express()

app.set("view engine", "ejs")

app.get("/", (req,res)=>{
    res.redirect("/login")
})

app.get("/login",(req,res)=>{
    res.render("login")
})

app.get("/register",(req,res)=>{
    res.render("register")
})
app.get("/game",(req,res)=>{
    res.render("game")
})

app.listen(3000,()=>{
    console.log("Server runin on port 3k lil vros")
})