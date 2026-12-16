const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer(function (req, res) {

   const date = new Date();
    const methd = req.method;
    const path = req.url;

    const hrs=date.getHours();
     const minutes=date.getMinutes();
     const sec=date.getSeconds();

    const timeFrame = `${hrs}:${minutes}:${sec}`

    const log=`${methd}: ${path} : ${timeFrame}`;

    fs.appendFileSync("log.txt",log,"\n","utf-8");
    
    switch (methd) {
        case 'GET': {
            switch (path) {
                case '/':
                    res.writeHead(200);
                    return res.end("You are at Home Page Mow");

                case '/about':
                    res.writeHead(200);
                    return res.end("Amit is Senior Backend Developer");

                case '/contact-us':
                    res.writeHead(200);
                    return res.end("Contact us at email:mosambi_34@gmail.com");

                case '/tweet':
                    res.writeHead(200);
                    return res.end("tweet1 \n tweet2\n tweet3 ");

                default :
                res.writeHead(400);
                return res.end("You are lost on Get request");
            }
         }
     break;
        case 'POST': {
            switch (path) {
                case '/tweet':
                    return res.end("Tweet on the post done Succeesfuly ");

                default :
                res.writeHead(400);
                return res.end("You are lost on Post request");       
                }
        }
        break;         
    }
    res.writeHead(404);
    return res.end("You are lost ");
});
server.listen(8000, () => {
    console.log("Server Created Succesfully");
});
