/*
👉 HTTP = HyperText Transfer Protocol
👉 Ye ek rule (protocol) hai jo browser aur server ke beech communication karata hai.

 * Server creating ==> http.createServer([options][, requestListener])

*/



const http = require("http");

const server = http.createServer(function(req, res){
    res.end("Hello World"); //ye line browser me print hogi jab hum localhost:3000 pe jayenge.
});

server.listen(3000);







