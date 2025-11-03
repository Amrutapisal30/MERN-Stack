const http=require('http')    //import java.util.*;
const server=http.createServer(function (req,res)
{
    res.writeHead(200,{'ContentType':'text/html'});
    res.write("Welcome to nodejs Application")
    res.end()
})

server.listen(5002) 
console.log("server listening...")

