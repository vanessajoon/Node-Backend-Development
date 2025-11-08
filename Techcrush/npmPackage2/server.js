// 1. create a reuseable nodejs function 
function greet(name){
    return `Hello welcome to vanessa package ${name}`
}
module.exports = {greet}

//2. turn it into a npm package with proper package.json
//3. publish it on npm so others can instsll it using npm install