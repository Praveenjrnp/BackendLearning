// node & npm
// working with node & npm
// npm init  --> package.json --> lekha-jokha of the project




/*

 * writeFile   --> fs.writeFile(path, data[, options], callback)
 * appendFile
 * copyFile
 * rename
 * unlink
 * rmdir  --> remove directory --> ye sirf blank folder ko delete karta hai, agar usme kuch bhi content hoga to wo delete nahi karega.
 
 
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

//----------------------------------------------------------------------
//unlink(path, callback) --> delete the file
fs.unlink("hello.txt", function(err){
    if(err) console.log(err);
    else console.log("File deleted successfully");
});

//----------------------------------------------------------------------
//rmdir(path, callback) --> remove directory
fs.rmdir("myFolder", function(err){   //myFolder naame ki folder dlt ho chuki hai aur usme koi content nahi tha. agar usme content hota to wo delete nahi hota, uske liye humein pehle uske andar ke content ko delete karna padta hai and then us folder ko delete karna padta hai.
    if(err) console.log(err);
    else console.log("Directory deleted successfully");
});


