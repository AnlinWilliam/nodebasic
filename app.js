/*const http=require('http')

const server=http.createServer((req,res)=>{
    res.end("This is server page")
    if(req.url=="/home"){
        res.end("This is home page")
    }
    if(req.url=="/profile"){
        res.end("This is profile page")
    }
})

server.listen(3000)*/

const express=require('express')
const app=express()

app.get('/',(req,res)=>{
    res.send("This is from express")
})

app.get('/home',(req,res)=>{
    res.send("This is homesss express")
})
app.get('/profile',(req,res)=>{
    res.send("This is profile express")
})
app.listen(3000,()=>{
    console.log("Port 3000 is running")
})