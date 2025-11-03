const http=require('http')
const server=http.createServer(function(req,res)
{
   if(req.url=='/')
   {
      res.writeHead(200,{'ContentType':'text/html'});
      res.write("<h1 style='color:red'>Welcome students</h1>")
      res.end()
   }
   else if(req.url=='/home')
   {   
    res.writeHead(200,{'ContentType':'text/html'});
    res.write("<h1 style='color:blue'>It is home page</h1>")
    res.end()
   }
   else if(req.url=="/about")
   {
    res.writeHead(200,{'ContentType':'text/html'});
    res.write("<h1 style='color:green'>it is about page</h1>")
    res.end()
   }
   else if(req.url=='/contact')
   {
 
    res.write("it is contact page")
    res.end()
   }
   else{
    res.write("invalid page")
    res.end()
   }
})
server.listen(4000)
console.log("Server listening...")