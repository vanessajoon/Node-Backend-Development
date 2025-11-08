const path = require('path')

console.log(path.sep)
console.log(path.join('/myPersonal', 'module'))
const base = path.basename('app.js')
console.log(base)


// path resolve
const absolute = path.resolve(__dirname, 'myPersonal', 'PathModule', 'app.js')
console.log(absolute)