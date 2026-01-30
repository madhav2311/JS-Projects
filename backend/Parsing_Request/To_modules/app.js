require('dotenv').config()
const port=process.env.PORT||2000
const http=require('http')
const requesthandler=require('./handler')
const server=http.createServer(requesthandler)

server.listen(port,()=>{
    console.log(`The server is runnig at http://localhost:${port}`)
})