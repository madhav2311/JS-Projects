require('dotenv').config()
const { response } = require('express')
const http=require('http')
const port=process.env.PORT||5000

const server=http.createServer((request,response)=>{
    if(request.url==='/'){
        response.setHeader('Content-Type','text/html');
        response.write('<html>')
        response.write('<head><title>Ecommerce Website</title></head>')
        response.write('<body>')
        response.write('<nav>')
        response.write('<a href="/home">Home</a>')
        response.write('<a href="/men">Men</a>')
        response.write('<a href="/women">Women</a>')
        response.write('<a href="/kids">Kids</a>')
        response.write('<a href="/cart">Cart</a>')        
        response.write('</nav>')
        response.write('</body>')
        response.write('</html>')
        return response.end()
    }
    else if(request.url.toLowerCase()==='/home'){
        response.setHeader('Content-Type','text/html');
        response.write('<html>')
        response.write('<head><title>Ecommerce Website</title></head>')
        response.write('<body>')
        response.write('<h1>Welcome to home </h1>')
        response.write('</body>')
        response.write('</html>')
        return response.end()


    }
    else if(request.url.toLowerCase()==="/men"){
         response.setHeader('Content-Type','text/html');
        response.write('<html>')
        response.write('<head><title>Ecommerce Website</title></head>')
        response.write('<body>')
        response.write('<h1>Welcome to Men Section </h1>')
        response.write('</body>')
        response.write('</html>')
        return response.end()

    }
    else if(request.url.toLowerCase()==="/kids"){
         response.setHeader('Content-Type','text/html');
        response.write('<html>')
        response.write('<head><title>Ecommerce Website</title></head>')
        response.write('<body>')
        response.write('<h1>Welcome to Kids Section </h1>')
        response.write('</body>')
        response.write('</html>')
        return response.end()

    }
    else if(request.url.toLowerCase()==="/cart"){
         response.setHeader('Content-Type','text/html');
        response.write('<html>')
        response.write('<head><title>Ecommerce Website</title></head>')
        response.write('<body>')
        response.write('<h1>Welcome to Cart </h1>')
        response.write('</body>')
        response.write('</html>')
        return response.end()

    }
    else if(request.url.toLowerCase()==="/women"){
         response.setHeader('Content-Type','text/html');
        response.write('<html>')
        response.write('<head><title>Ecommerce Website</title></head>')
        response.write('<body>')
        response.write('<h1>Welcome to Women Section </h1>')
        response.write('</body>')
        response.write('</html>')
        return response.end()

    }
    
    request.statusCode=404;
    response.setHeader('Content-Type','text/html')
    response.write('<html><head><title>404 - Not Found </title></head><body><h1>404 - Not Found </h1></body></html>')
    return response.end()

}).listen(port,()=>{
    console.log(`You server is running at http://localhost:${port}`)
})