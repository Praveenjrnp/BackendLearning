const express = require('express');
const app = express();

// ham Ham ab in 2 lines ke baad se 'routes' create kar sakte hain, kisi bhi URL me 'Domain Name' ke baad jo bhi likha hoga wo 'route' hoga, like --> domain.com/chacha, domain.com/route2, domain.com/route3, etc.

// app.get(route, requestHandler) --> is function ka use hum 'GET' request ke liye karte hain, jab bhi koi user 'GET' request karega to uska response kya hoga wo hum yaha define kar sakte hain. (requstHandler ek 'Middleware' hota hai.)

//RequestHandler ek function hota hai jisme do parameters hote hain, 'req' aur 'res', 'req' ka use hum request ke data ko access karne ke liye karte hain, aur 'res' ka use hum response bhejne ke liye karte hain.



app.get('/', function(req, res){
    res.send('Hello World');
})

app.get('/profile', function(req, res){
    res.send('Hello World from profile');
})

// app.listen(PORT) --> iski help se ham 'server' ko chalate hain. (Routes banane ke baad)
app.listen(3000, function(){       
    console.log('Server is running on port 3000');
})




/*

 * PORT = 3000 (Developement ke liye use)

*/




