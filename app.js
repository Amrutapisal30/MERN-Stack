const express=require('express')
const app=express()
app.get('/',function(req,res)
{
    res.send("welcome students")
})
app.get('/home',function(req,res)
{
    res.send("<h1 style='color:red'>it is home page</h1>")
})
app.get('/about',function(req,res)
{
    res.send("it is about page")
})
app.get('/help',function(req,res)
{
    res.send([
        {
            name:'john',
            sal:34000
        },
        {
            name:'blake',
            sal:54000
        },
        {
            name:'martin',
            sal:24000
        }
    ])
})
app.get('/contact',function(req,res)
{
    res.send(`<input type="text" placeholder="Enter name"><br><br>
        <input type="button" value="submit"><br><br>
        <a href="/home">Home</a>
        `)
})
app.listen(5000)
console.log("server listening... ")