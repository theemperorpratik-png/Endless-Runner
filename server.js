const session = require("express-session")
const express = require("express")
const mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/endlessRunner").then(()=> console.log("MongoDb connected")).catch(err => console.log(err))
const app = express()
//to enable json reading
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const gameRoutes = require("./routes/game")
//setting up sessions ahh
app.use(session({
    secret: "ninja-secret-key",
    resave: false,
    saveUninitialized: false
}))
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
//now creating login rotue
app.post("/login", async(req,res)=>{
    try{
        const user = await User.findOne({
            username:req.body.username
        })
        if(!user){
            return res.send("User not found")
        }
        const passwordMatch = await bcrypt.compare(
            req.body.password,user.password
        )
        if(!passwordMatch){return res.send("Wrong password")}
        req.session.userId = user._id
        return res.redirect("/game")
    }catch(err){res.send("loGin Error!")}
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
app.get("/game", async (req, res) => {
    if (!req.session.userId) {
        return res.redirect("/login")
    }
    const user = await User.findById(req.session.userId)
    res.render("game", {
        username: user.username
    })
})
//addin logout
app.get("/logout",async (req, res) => {
    if (!req.session.userId) {
        return res.redirect("/login")
    }
    const user = await User.findById(req.session.userId)
    res.render("game", {
        username: user.username
    })
})
//adding route for leaderboard
app.get("/leaderboard", async(req,res)=>{
    try{
        const users = await User.find()
        .sort({highscore:-1})
        .limit(10)
        res.render("leaderboard",{
            users:users
        })
    }catch(err){
        res.send("Eroor Loading Leaderboard")
    }
})
//saving score
app.use("/game", gameRoutes)
app.listen(3000,()=>{
    console.log("Server runin on port 3k lil vros")
})