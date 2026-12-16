const eventEmitter=require("node:events");
class chat extends eventEmitter{
    sendMassage(msg){
        console.log("Message send :"+msg);
        this.emit("messageReceived",msg);
    }
}
const Chat = new chat();
Chat.on("messageReceived",(msg)=>{
     console.log("Message Sent Successufully  :"+msg);
})
//Chat.sendMassage("Hello Amit");
// handling error in events
const eventEmitters=new eventEmitter();
eventEmitters.on("error",(err)=>{
    console.error(`Error Occured: ${err.message}`);
});
eventEmitters.emit("error", new Error("Something Went Wrong"));

