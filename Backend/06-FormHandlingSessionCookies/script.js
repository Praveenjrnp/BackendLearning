// npm i cookie-parser

/* Session & Cookie

 . Ham kuchh bhi data 'browser' pe rakh skte hain.
 . Aur jab kuchh bhi request Backend per karenge wo Frontend par saved data automatically backed par chala jayega.


Feature                         | Cookies	    |  Session
--------------------------------------------------------------------------
Data kahan store hota hai       | Browser	    |  Server
Securit                         | Kam secure    |  Zyada secure
Size	                        | Chhota	    |  Zyada data store ho sakta


*/



const express = require('express');
const app = express();


// Session-Cookie  

// Jab ham server ko kuchh bhejte hain to wo ham 'plain-text' bhejte hain, lekin server ko wah 'Blob' form me milta hai, ab is chij ko vapas readable ye 👉 2-lines banate hain. Hamara jo data hai wo hame mil jayega.
app.use(express.json());                         // Ye json-based data ko readable banata hai
app.use(express.urlencoded({ extended : true})); // x-www-form-urlencoded ko readable banata hai





app.get('/', function(req, res){
    res.send('Hello World');
})

app.get('/profile', function(req, res){
    res.send('Hello World from profile');
})


app.listen(3000, function(){       
    console.log('Server is running on port 3000');
})








