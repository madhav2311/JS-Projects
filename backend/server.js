const express=require("express")//importing express 

// //to establish connection between js and .env file 
// require('dotenv').config()
// const app=express()
// const port=process.env.PORT
// app.get('/',(req,res)=>{
//     res.send("<h1>Hey Brother !</h1>")
// })

// app.get('/home',(request,response)=>{
//     response.send("Hey You're in Home !")

// })
// app.listen(port,()=>{
//     console.log(`hey server is running in http://localhost:${port}`)
// })

// const http=require('http')
// const port=process.env.PORT||2000
// const server=http.createServer((request,response)=>{
//     if(request.url==='/'){
//     response.setHeader('Content-Type','text/html');
//     response.write('<html>');
//     response.write('<head><title>Madhavan S</title></head>');
//     response.write('<body><h1>Like Subscribe to Madhavan S </h1></body>')
//     response.write('</html>')
//     return response.end();
//     }
//     else if(request.url==='/home'){
//         response.setHeader('Content_Type','text/html');
//         response.write('<html><head><title>Home</title></head><body><h1>hey madhav you are in home </h1></body></html>');
//         return response.end()

//     }
//     console.log(request.url,request.method,request.headers);
//     // process.exit();
// })
// server.listen(port,()=>{
//     console.log(`http://localhost:${port}`)
// })
require('dotenv').config()
const port=process.env.PORT
const http=require('http')
const server=http.createServer((request,response)=>{
    if(request.url==='/home'){
        response.setHeader('Content-Type','text/html')
    response.write('<html><head><title>Madhav</title></head><body><h1>You are in Home </h1></body></html>')
    return response.end()

    }
    else if(request.url==='/products'){
        response.setHeader('Content-Type','text/html')
    response.write('<html><head><title>Madhav</title></head><body><h1>You are in products</h1></body></html>')
    return response.end()
    }
    response.setHeader('Content-Type','text/html')
    response.write('<html><head><title>Madhav</title></head><body><h1>Hello madhav</h1></body></html>')
    response.end()
})
server.listen(port,()=>console.log(`the server is running at http://localhost:${port}`))
