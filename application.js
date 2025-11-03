const express=require('express')
const app=express()
// application level middleware
app.use((req,res,next)=>
    {
      console.log("middleware called");
      console.log("time:",Date.now())
      next()
    })  
app.get('/home',function(req,res)
{
    res.send("This is home page")
})
app.get('/about',function(req,res)
{
    res.send("This is about page")
})
app.get('/contact',function(req,res)
{
    res.send("This is contact page")
})
app.listen(5000)
console.log("server listening...")