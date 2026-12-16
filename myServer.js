const http=require("node:http");
const server=http.createServer(function (req,res){
    console.log("Incoming Request");
    res.writeHead(200);
    res.end("Thanks for wisiting Amit  server ");

});
server.listen(8000,()=>{
    console.log("Server crated Successfully");
})