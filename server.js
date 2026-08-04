const express = require("express")
const mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/endlessRunner").then(()=> console.log("MongoDb connected")).catch(err => console.log(err))
const app = express()
app.use(express.urlencoded({ extended: true}))//enables express to read html fro data
//for hash password(hasing is just encrypting data)
const bcrypt = require("bcrypt")
const User = require("./models/User")
app.post("/register", async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        const user = new User({
            username: req.body.username,
            password: hashedPassword
        })
        await user.save()
        res.redirect("/login")
    } catch (err) {
        console.log(err)
        res.send("Registration failed")
    }
})
app.use(express.static("public"));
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