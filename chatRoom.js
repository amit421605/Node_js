const eventEmitter=require("node:events");
class ChatRoom extends eventEmitter{
    constructor(){
        super();
        this.Users=new Set();
    }
    join(user){
        this.Users.add(user);
        this.emit("join",user);
    }
    sendMassage(user, message){
        if(this.Users.has(user)){
            this.emit("SendMessage",user,message);
        }else {
            console.log(`${user} Not in the chat`);
        }
    }

    leave(user){
        if(this.Users.has(user)){
            this.Users.delete(user);
            this.emit("left",user);
        } else {
             console.log(`${user} Not in the chat`);
        }
    }
}
module.exports=ChatRoom;