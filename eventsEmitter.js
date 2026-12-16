const eventEmitter=require("node:events");
// import thr modules of eventEmitter 
const eventsemitter=new eventEmitter();
// creating an instance of it 

// creationg a actual event;
eventsemitter.on("greet",(username )=>{
    console.log(`hello ${username}`);
});
// same event can be listen by multile listners eg:
// first the above litnes and these one executes 
eventsemitter.on("greet",(username)=>{
     console.log(`hey ${username}`);
})

// creating a event which can listen only one time
eventsemitter.once('pushNotify',()=>{
    console.log("Loginned Successufully ");
});
// calling an eventlistner on particular event onlyy here is"greet"
eventsemitter.emit("greet","Amit Gupta");
// eventsemitter.emit("greet","Backend Developer");

// called only once 
eventsemitter.emit('pushNotify');
eventsemitter.emit('pushNotify');

// creating event in liitle different way
const myListner=()=>{console.log("i am called")};
eventsemitter.on("test",myListner);
// calling first time 
eventsemitter.emit("test");
eventsemitter.removeListener("test",myListner);
//calling after removing that [articular event listner]
eventsemitter.emit("test");


// checking for a particular events how many listnes are present 
console.log(eventsemitter.listeners("greet"));
console.log(eventsemitter.listenerCount("greet"));
