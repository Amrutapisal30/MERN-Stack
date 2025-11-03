const express=require('express')
const app=express()
const info=require('./emp.json')

app.get('/data',(req,res)=>
{
  res.json(info)
})

app.listen(5002)
console.log("server listening...")
//Task
//1.To display employee whose department is IT
//2.To display employee whose department is comp
//3.To display employee whose salary is greater than 10000