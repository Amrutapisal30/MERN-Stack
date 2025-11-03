const express=require('express')
const path=require('path')
const app=express()
const filepath=path.join(__dirname,'public')
console.log(filepath)
const validate=require('./validate.js')

const bodyParser=require('body-parser')
app.use(bodyParser.urlencoded({extended:true}))


app.use(bodyParser.json())

// app.use(validate)
app.get('/',function(req,res)
{
     res.sendFile(`${filepath}/nav.html`)
})
app.get('/home',function(req,res)
{
    res.sendFile(`${filepath}/home.html`)
})
app.get('/about',function(req,res)
{
    res.sendFile(`${filepath}/about.html`)
})
app.get('/contact',function(req,res)
{
    res.sendFile(`${filepath}/contactform.html`)
})
app.post('/submit',validate,function(req,res)
{
    //console.log(req.body)
    res.sendFile(`${filepath}/welcome.html`)
})
app.listen(5003)
console.log("server listening")