const express = require('express')// Importing Express
const app = express() // Using Express inside app variable which has all functionalities. 
require('dotenv').config();

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/Twitter',(req,res)=>{
    res.send("Twitter Username");
})
app.get('/login',(req,res)=>{
    res.send('<h1>Please Login Here</h1>')
})
app.get('/youtube',(req,res)=>{
    res.send("<h2>Chai Aur Code</h2>")
})
app.listen(process.env.PORT, () => { // Server Running
  console.log(`Example app listening on port ${process.env.PORT}`)
})
