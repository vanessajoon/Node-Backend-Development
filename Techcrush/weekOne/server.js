// modules are building blocks of node js applications note they are reuseable
// types of modules
// 1 core modules also known as built in modules eg "fs: file system modules" example
const fs = require('fs');
const express = require('express')
const math = require('./math')
// const chalk = require('chalk')

fs.readFile('example.txt','utf8', (err, data) => {
    if (err) console.log(err);
    else console.log(data)
})
// 2  local modules
// console.log(math.add(10, 2));
// console.log(math.multiply(5, 2));

// 3 third party modules
// console.log(chalk.blue('Hello from chalk'))
 const port = 4000;
const app =express()
app.get('/', (req, res)=> {
    res.send('Hello World')
});
app.listen(`${port}`)
console.log(`App is running on port ${port}`)



