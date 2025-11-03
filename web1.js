const express=require('express')
const path=require('path')
const app=express()
const filepath=path.join(__dirname,'public')
console.log(filepath)
const bodyParser = require('body-parser')

app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())

app.get('/home',function(req,res)
{
    res.sendFile(`${filepath}/register.html`)
})

app.post('/submit',function(req,res)
{
   console.log(req.body)
   res.sendFile(`${filepath}/nav.html`)
})
app.listen(5004)
console.log("server listening")