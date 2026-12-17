const express=require("express");
const app=express();

app.use(express.json());
const port=8000;

let BOOK=[{title:"Rich Dad Poor Dad",
          id:1,
          author:"Tim Kinslow" }
        ,{
            title:"Think ans Gorw Rich ",
            id:2,
            author:"Robert Carlos "
        }
]
app.get("/books",(req,res)=>{
  res.status(200).json(BOOK);
});
app.get("/books/:id",(req,res)=>{
     let id = Number(req.params.id);
     if(isNaN(id)){
        return res.status(400).json({error:"Id must be a Number type "});
     }
     let book = BOOK.find((e)=> e.id===id);
     if(!book){
       return  res.status(400).json({ error:`book with id:${id} Doesn't Exist `})
     }
    return res.status(200).json(book);
});
// designing a post request on server to storing the new book data into a array 
// for these we use the concepts of middle ware => it helps to read the data format and perform operations accordingly
 // app.use(express.json()); creating a plug in  for taking the post requets 
app.post("/books",(req,res)=>{
const {title,author}=req.body ; 
const id=BOOK.length+1;

if(!title || title==="") {
  return   res.status(400).json({error:"Title is Required"});
}
if(!author || author===""){
      return   res.status(400).json({error:"author is Required"});
}
const newBook={id,title,author};

   BOOK.push(newBook);
   return res.status(201).json({message:"Book Created succefully"});

});
//now creating a routing for deleting a book with given index
// accepting the id, verifing the id whetehr it is <0 or isNan, and then finding that book index which 
// mathching the id , and then if it is true delete it 
app.delete("/books/:id",(req,res)=>{
  const id=Number(req.params.id);
  if(isNaN(id)){
    return res.status(400).send(`Id must be of Integer type`);
  }
  if(id<0){
   return res.status(400).send(`Id must be a Positive Integer`); 
  }
  const indexToDelete=BOOK.findIndex((e)=>e.id===id);
  if(!indexToDelete){
    return res.status(400).send(`Book With ${id} does not found `); 
  } else {
     BOOK.splice(indexToDelete,1);
    return res.status(200).send(`Book With ${id} Deleted SuccesFully ! !  `); 
  }

});
app.listen(port,()=>{
    console.log(`Your server is running on port ${port}`);
})