const os=require('os');
const fs=require('fs')
const express=require('express');

const {checkin,register}=require('./registration');
console.log(os.hostname())
console.log(os.platform())
console.log(os.freemem())
const app=express();      

app.get('/',(req,res)=>{
    console.log(req)
    res.send("hello world");
})


app.post("/register",(resq,res)=>{
    res.send("user registered");
})
app.listen(3000,()=>{
    console.log("server started at port 3000");
});


checkin();
register();