const http=require("node:http");
const server=http.createServer(function(req,res){
    console.log(`server created at `);
    // console.log(req.url);
    switch(req.url){
      case '/':
        res.writeHead(200);
        return res.end("you are on the home page ");

        case '/about':
        res.writeHead(200);
         return    res.end("Amit Is backend developer");

         case '/contact-us':
              res.writeHead(200);
             return res.end("Contact us at Mosambi_34@gmail.com");

             default:
                res.writeHead(404);
                return res.end("You are lost ");

    }
   
    res.end("Response from Amit Servers");
});
server.listen(8000,()=>{
    console.log("server created SuccessFully");
});