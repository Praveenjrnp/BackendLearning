// node & npm
// working with node & npm
// npm init  --> package.json --> lekha-jokha of the project




/*

 * writeFile   --> fs.writeFile(path, data[, options], callback)
 * appendFile
 * copyFile
 * rename
 * unlink
 
 */


const fs = require("fs");

// writeFile

fs.writeFile("hey.txt", "This is my first file created using Node.js", function(err){
    if(err) console.log(err);
    else console.log("File created successfully");

});


//----------------------------------------------------------------------
//appendFile
fs.appendFile("hey.txt", "\nThis is the second line & from this space it is added in the file -->'hey.txt'.", function(err){
    if(err) console.log(err);
    else console.log("File updated successfully");  
});

//----------------------------------------------------------------------
//copyFile  
fs.copyFile("hey.txt", "hello.txt", function(err){
    if(err) console.log(err);
    else console.log("File copied successfully");
});

//----------------------------------------------------------------------
//rename
fs.rename("myFile.txt", "greet.txt", function(err){
    if(err) console.log(err);
    else console.log("File renamed successfully");
});





