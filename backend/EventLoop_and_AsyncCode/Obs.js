const fs=require('fs')
console.log('1. Start of the script !')

//Synchronous (blocking) operations line by line execution .
console.log('2. reading a file sychronously !')
const datasync=fs.readFileSync('user.txt','utf-8')
console.log('3.Synchronous file reading is complete !')

//Asynchronous File reading no priority depends on the execution we may get diffrent order in asynchronous execution
console.log('4. reading a file Asynchronously  ')
fs.readFile('user.txt','utf-8',(err,dataAsync)=>{
    if(err) throw err;
    console.log('6. Asynchronous read complete !')
})
console.log('5. End of the Code !')
