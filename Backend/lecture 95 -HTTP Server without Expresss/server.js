import http from "node:http";


const server = http.createServer() // return a new instance of server.
 

server.listen(3000,()=>{
    console.log("Server started on port",3000);
})