const ChatRoom = require ("./chatRoom.js");
const chats= new ChatRoom();
chats.on("join",(user)=>{
    console.log(`${user} has joined the chat`);
});
chats.on("SendMessage",(user,message)=>{
    console.log(`${user} : ${message}`);
});
chats.on("left",(user)=>{
    console.log(`${user} has left the chat `);
});

chats.join("Alice");
chats.join("Bob");
chats.sendMassage("Alice","Hey I'm Alice Hello EveryOne");
chats.sendMassage("Bob","Hey I'm BOB Hello EveryOne");
chats.leave("Alice");
chats.sendMassage("Alice","Hey I'm Alice Hello EveryOne");
chats.leave("Bob");