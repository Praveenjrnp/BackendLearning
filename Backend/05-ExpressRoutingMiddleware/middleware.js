/*

 * Middleware ko use karne ke 2 tarike hote hain, 'Application Level Middleware' aur 'Router Level Middleware'.

 * Application Level Middleware --> is tarah ke middleware ko hum 'app.use()' function ke through use karte hain, isme hum ek function pass karte hain jisme 3 parameters hote hain, 'req', 'res', aur 'next'. 'next' ka use hum isliye karte hain taki jab middleware ka kaam complete ho jaye to wo next middleware ya route handler ko call kar sake.

 * Router Level Middleware --> is tarah ke middleware ko hum 'router.use()' function ke through use karte hain, isme bhi hum ek function pass karte hain jisme 3 parameters hote hain, 'req', 'res', aur 'next'. 'next' ka use hum isliye karte hain taki jab middleware ka kaam complete ho jaye to wo next middleware ya route handler ko call kar sake.

 * next() → next middleware ya route ko call karta hai.
 * Agar next() nahi call kiya → request wahi ruk jati hai.
 

*/




const express = require('express');
const app = express();


app.use(function(req, res, next){
    console.log("Middleware chala, lekin code abhi aage forward nahi hua, isliye ~~ next() ~~ likhna padega");
    next();
});


app.get('/', function(req, res){
    res.send('Hello World from Middleware');
});






app.get('/about', function(req, res){
    res.send('Frontend --> Backend --> Frontend');
});

app.get('/errHandle', function(req, res){
    return next(new Error('Kuchh gadbad hai'));
});





// Error Handling --> app.use(function(err, req, res, next){...});   -->> iska use karte hain.

app.use(function(err, req, res, next){
    console.error(err.stack);
    res.status(500).send('Something broke! Kuchh gadbad hai.');
});


app.listen(3001, function(){       
    console.log('Server is running on port 3001');
});