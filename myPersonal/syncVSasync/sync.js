const {readFileSync, writeFileSync}= require('fs');
console.log('Hello')
const first = readFileSync('../FsModule/first.txt', 'utf8')
const second = readFileSync('../FsModule/second.txt', 'utf8')
// console.log(first)
// console.log(second)
writeFileSync('./result-sync.txt', `Here is the result: ${first}, ${second}`, {flag: 'a'})

console.log('done with this task')
console.log('starting the next one')