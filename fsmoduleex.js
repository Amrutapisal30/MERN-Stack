const fs=require('fs')
const { getDefaultAutoSelectFamilyAttemptTimeout } = require('net')
const path = require('path')
//readFileSync()----  blocking---sync
// var data=fs.readFileSync('files/file1.txt','utf-8')
// console.log(data)
// console.log("start one")
// console.log("start two")
// //welcome to nodejs application,start one ,start two
//readFile()-  non blocking ---async
// fs.readFile("files/file1.txt",'utf-8',(err,data)=>
// {
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log(data)}
// })  //3sec
// console.log("start one")  //0 sec
// console.log("start two")// 0 sec

//writeFileSync()-  blocking ----sync
// fs.writeFileSync('files/file1.txt','Good Evening')
// console.log("content added successfully...")


// const foldername='myfolder'
// fs.mkdir(foldername,{recursive:true},(err)=>
// {
//     if(err)
//     {
//         console.log("error")
//     }
//     else{
//         console.log("folder created successfully ")
//     }
// })
// //recursive:true- option allows creating parent directories if they dont already exist.

// // fs.mkdirSync("ppp")
// fs.rmdirSync("ppp")

//writeFile --- async ---non blocking
// fs.writeFile('files/f3.txt','this is new content',(err)=>
// {
//     if(err)
//     {
//         console.log(err)
//     }
// })
// console.log("content added successfully...")
//appendFile--- non blocking--- async
// fs.appendFile('files/f3.txt','hello world',(err)=>
// {
//     if(err)
//     {
//         console.log(err)
//     }
// })
// fs.appendFileSync('files/f2.txt','good Morning')
//delete file-
fs.unlink('files/f3.txt',function()
{
    console.log("file deleted successfully")
})
//Fs Module--- 
// CRUD operation-   folder--- fruites.txt  __dirname,path
// writeFile,rename,readfile,appendfile,deleteFile


// Interview question
// 1)what is fs module?
// 2)what is difference between readFile() and readFileSync() function
// 3)Explain path module.children
// 4)How to create destination floder path using path module.
