//creating api routes to store stats
const express = require("express")
const router = express.Router()
const User = require("../models/User")
router.post("/save-score", async(req,res)=>{
    try {
        const user = await User.findById(req.session.userId)
        if(!user){
            return res.status(401).send("Not logged in")
        }
        const {score, coins} = req.body
        user.coins += Number(coins)
        if(Number(score) > user.highScore){
            user.highScore = Number(score)
        }
        await user.save()
        res.send("Score Saved")
    }catch(err){
        res.status(500).send("Error saving score")
    }

})
module.exports = router