// Fundamentals of JS :
// Arrays & Objects
// functions return
// Async JS coding
// forEach, map, filter, find, indexOf     


//forEach
var arr = [1,2,3,4,5];
arr.forEach(function(val){
    console.log(val + " hello");
})


//=========================================================
//map  [Jab bhi 'map' dekhna hai, mann me ek Blank Array banana hai aur utni hi blank-spaces bhar dena hai jitni Original Array me thi.]
// Jab diye huye array se ek aur nya Array create karna chahte hain to 'map' use hota hai.

var arr1 = [1,2,3,4,5];
var kuchhBhi = arr1.map(function(val){
    return val + 10;
    
})
console.log(kuchhBhi);


//=========================================================
//filter

var arr2 = [1,2,3,4,5];
var kuchhBhi2 = arr2.filter(function(val){
    if(val > 3){return true;}
    else return false;
})
console.log(kuchhBhi2);


//=========================================================
//find

var arr3 = [0,1,2,3,4,5];
var kuchhBhi3 = arr3.find(function(val){
    if(val === 2)return val;
    
})
console.log(kuchhBhi3);

//=========================================================
//indexOf

var arr4 = [1,2,3,4,5];
var kuchhBhi4 = arr4.indexOf(5);
console.log(kuchhBhi4);


// =========================================================
// =========================================================
// =========================================================
// =========================================================
// =========================================================
// =========================================================


// Objects {kuchhBhi : "kuchhBhi"} --> Ye pattern me jab likhte hain to 'obj'

var obj = {
    name : "nick",      
    age : 20, 
    city : "delhi" 
}
obj["name"]
// OR
obj.name

//=========================================================

// Functions return

function add(a,b){    // func ki length --->add.length => 2 => here coz a & b
    return a + b;
}   
var sum = add(10,20);
console.log(sum);


//=========================================================

// Async JS coding

console.log("hello");
setTimeout(function(){
    console.log("I am inside setTimeout after 2ms");
}, 2000)
console.log("bye");


// await ki use karne ki neccesity isliye padti hai kyunki setTimeout ek asynchronous function hai, jo ki apne andar ke code ko turant execute nahi karta, balki uske baad ke code ko execute karta hai. Jab hum setTimeout ke andar ka code execute karna chahte hain, toh humein uske complete hone ka wait karna padta hai. Agar hum await ka use nahi karenge, toh setTimeout ke andar ka code execute hone se pehle hi "bye" print ho jayega, jo ki expected output nahi hoga. Isliye await ka use karke hum ensure kar sakte hain ki setTimeout ke andar ka code complete hone ke baad hi "bye" print ho.

// line-by-line , code chale to ise kahte hain ==> synchronous code




// jo bhi code Async nature ka ho, use side stack me bhej do and agle code ko chalao jo bhi Sync nature ka ho, jab bhi sara Sync code chal jaye, tab check karo ki Async code complete hua ya nahi and agar complete hua hai to uyse main stack me le aao and execute kar do.

// Asynchrounous functions banane k liye "function" ke pehle "async" word lagate hain.

async function myFunc(){

    var blob = await fetch(`https://randomuser.me/api/`);
    var ans = await blob.json();

    console.log(ans.results[0].name);
}
myFunc();








