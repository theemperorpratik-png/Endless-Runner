//getting mongoose module to work w mongodb
const mongoose = require("mongoose")
//creating new database
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    coins: {
        type: Number,
        default: 0
    },
    highScore: {
        type: Number,
        default: 0
    }
    
})
module.exports = mongoose.model("User", userSchema)
