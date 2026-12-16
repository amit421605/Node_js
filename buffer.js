const {Buffer}=require("node:buffer");
const buf=Buffer.alloc(20);
const buffFromString=Buffer.from("Amit Gupta");

const unsafeBuf=Buffer.allocUnsafe(20);
unsafeBuf.fill(0);
// console.log(buf);
// console.log(unsafeBuf);
// console.log(buffFromString);
// console.log(buffFromString.toString());
// console.log(buffFromString.length);

 const myBuf=Buffer.from([63,68,61,69]);
 //console.log(myBuf.toString());
const newBuf=Buffer.from("chai Aur code ");
console.log(newBuf.toString());
newBuf[0]=0X4A;
console.log(newBuf.toString());
// console.log(newBuf.toString("utf8",0,4));

const hello =Buffer.from("Hello ");
const world=Buffer.from("World");
const merge=Buffer.concat([hello,world]);
console.log(merge.toString());