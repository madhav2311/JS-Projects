const fs=require('fs')
function requesthandler(request,response){//creating a server where server has two parameters request and response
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
    request.statusCode=302
    const body=[]
    request.on('data',chunk=>{
        console.log(chunk)
        body.push(chunk)
    })
    request.on('end',()=>{
        const fullbody=Buffer.concat(body).toString();
        console.log(fullbody)
        const params=new URLSearchParams(fullbody)
         const bodyObject=Object.fromEntries(params)
        // for(const[key,value] of params.entries()){
        //     bodyObject[key]=value
        // }
        console.log(bodyObject)
        fs.writeFileSync('user.txt',JSON.stringify(bodyObject))

    })
    response.setHeader('Location','/')
    // return response.end()
    }
    

    response.setHeader('Content-Type','text/html')
    response.write('<html><head><title>Madhav</title></head><body><h1>You are in Home</h1></body></html>')
    return response.end()
}
module.exports=requesthandler;