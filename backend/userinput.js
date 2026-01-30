require('dotenv').config()
const fs=require('fs')
const port=process.env.PORT 


const http=require('http')

const server=http.createServer((request,response)=>{
    if(request.url==='/form'){
    response.setHeader('Content-Type','text/html');
    response.write('<html><head><title>Form</title></head><body><h3>Enter the details</h3><br>')
    response.write('<form action ="/submit-details "method="POST"><input type="text" placeholder="Name" name="username" required ><br>')
    response.write('<label for="gender">Gender:</label><br><label for="male" >male</label><input type="radio" name="gender" id="male" value="male" required><label for="female" >female</label><input type="radio" name="gender" id="female" value="female" required><br><br>')
    response.write('<button type="submit" value="submit" >Submit</button>')
    response.write('</form></body></html>')
    return response.end()
    }
    else if(request.url==='/submit-details'&& request.method==="POST"){
    // response.setHeader('Content-Type','text/html')
    // response.write('<html><head><title>Madhav</title></head><body><h1>You are in submit-details</h1></body></html>')
    request.statusCode=302
    fs.writeFileSync('user.txt','madhavan')
    response.setHeader('Location','/')
    // return response.end()
    }
    response.setHeader('Content-Type','text/html')
    response.write('<html><head><title>Madhav</title></head><body><h1>You are in Home</h1></body></html>')
    return response.end()

}).listen(port,()=>{
    console.log(`The server is running at http://localhost:${port}`)

})