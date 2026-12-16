const fs=require('node:fs');
console.log("strat of Script");
//const val=fs.readFileSync('notes.txt','utf-8');// blocks the rest operation until its completion
// console.log(val);
//npm init =>package.json =>keep the project information from version to all dependecies
// npm install @types/node => a third party module is installed it get stored in a diferent folder
// fs.writeFileSync('copy.txt',"Hello guys",'utf-8');=> it always overRide the content
// fs.appendFileSync('copy.txt',val,'utf-8');
// fs.mkdirSync('games/xyz/newGame' , {recursive:true});// creates new directory with folders
//fs.rmdirSync('games/xyz/newGame');// removes the new Game file
// fs.unlinkSync('copy.txt');// delete the copy.txt file

// writing a non-blocking operation to read the file
fs.readFile('notes.txt','utf-8',(error,data)=>{
 if(error)console.log(error);
 else (console.log("Contents of a file : "+data));
})
console.log("End of Script");