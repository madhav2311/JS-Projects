const port=3000||2000
const requesthandler=require('./handler')
const http=require('http').createServer(requesthandler).listen(port,()=>{
    console.log(`The server is running at http://localhost:${port}`)
})
