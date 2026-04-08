const http = require('http')


const server = http.createServer((req, res) => {
    res.end("Hello World")   //Koi bhi kuchhh bhi hamare server pe kuchh request bhejta hai,to uske response me ham "Hello World" bolenge.

})   // yha tak just server create hua hai, ab ise run bhi karana hai so==>>
 server.listen(3000, () => {
    console.log("✅ Server started") 
 })







