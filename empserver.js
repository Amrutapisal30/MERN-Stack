const http=require('http')
const data=require('./emp.json')
const server=http.createServer(function(req,res)
{ 
     if(req.url=='/'){
        res.writeHead(200,{'contentType':'application/json'})
        res.write(JSON.stringify(data))
        res.end()
     }
     else if(req.url=='/comp') {
           res.writeHead(200,{'contentType':'application/json'})
           var d=   data.filter((e)=>
            {
               return e.dep=="comp"//ENTC==comp
            })
            res.write(JSON.stringify(d))
            res.end()
     }
      else if(req.url=='/ENTC'){
        res.writeHead(200,{'contentType':'application/json'})
           var d=   data.filter((e)=>
            {
               return e.dep=="ENTC"//ENTC==comp
            })
            res.write(JSON.stringify(d))
            res.end()
      }
       else if(req.url=='/marketing'){
            res.writeHead(200,{'contentType':'application/json'})
           var d=   data.filter((e)=>
            {
               return e.dep=="marketing"//ENTC==comp
            })
            res.write(JSON.stringify(d))
            res.end()  
     }
     else{
        res.write("404 Page not found")
        res.end()
     }

})
server.listen(4002)
console.log("server listening...")