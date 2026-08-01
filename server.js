const express = require("express")

const app = express()

app.get("/", (req,res)=>{
    res.send("checking runnn")
})

app.listen(3000,()=>{
    console.log("Server is runin on port 3k lil vros.")
})