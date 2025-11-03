
const express=require('express')
const fs=require('fs')
const app=express()

app.get('/data',(req,res)=>
{
    fs.readFile('emp.json','utf-8',(err,jsonData)=>
    {
        if (err)
        {
            res.send("Error")
        }
        res.send(JSON.parse(jsonData))
    })
})

app.listen(5001)
console.log("server listening...")