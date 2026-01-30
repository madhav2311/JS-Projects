function handler(request,response){
    if(request.url==='/'){
        response.setHeader('Content-Type','text/html');
        response.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home</title>
</head>
<body>
    <h1>Welcome to Home Pa ge</h1>
    <a href="/calculator">Link to Calculator </a> 
</body>
</html>`)
return response.end()
    }
    else if(request.url==='/calculator'){
        response.setHeader('Content-Type','text/html')
        response.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>
</head>
<body>
    <h2>Sum of two numbers </h2>
    <form action="/calculator-result" method="POST">
        <label>Enter number 1 :</label><br>
        <input type="text" name="num1" id="num1" value="0" placeholder="0" required><br>
        <label>Enter number 2 :</label><br>
        <input type="text" name="num2" id="num2" value="0" placeholder="0" required><br>
        <button type="submit">Submit</button>

    </form>
    
</body>
</html>`)
return response.end()
    }
    else if(request.url==='/calculator-result'){
        const sumbody=[]
        request.on('data',chunk=>sumbody.push(chunk))
        request.on('end',()=>{
            const parsedbody=Buffer.concat(sumbody).toString()
            let params=new URLSearchParams(parsedbody)
            const num1=Number(params.get('num1'))
            const num2=Number(params.get('num2'))
            let sum=num1+num2
            response.setHeader('Content-Type','text/html')
             response.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Results</title>
</head>
<body>
    <h1>the sum is : ${sum}</h1><br><br>
    <a href="/">To Home </a>
</body>
</html>`)
return response.end()

        })
        
    }
}
module.exports=handler