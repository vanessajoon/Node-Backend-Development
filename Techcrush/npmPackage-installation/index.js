const axios = require("axios");

axios.get('https://jsonplaceholder.typicode.com/todos/1')
.then(r => console.log("Axios GET response;", r.data))
.catch(e => console.error("Axios GET error", e))

//Lodash dependency
// const _ = require('lodash')
// console.log('Shuffled array', _.shuffle([1, 2, 3, 4, 5]))
// console.log('Chunked array', _.chunk([1, 2, 3,4,5,6]), 2)

// const debunkedFunction = _.debounce(() =>{
//     console.log("Debounced function executed")
// }, 2000)
// debunkedFunction()