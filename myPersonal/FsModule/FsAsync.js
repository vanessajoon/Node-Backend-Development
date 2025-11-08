const {readFile, writeFile, write} = require('fs')

readFile('./first.txt','utf8', (err, data) => {
    if (err){
        console.log(err)
    }
    const first = data
    readFile('./second.txt', 'utf8', (err, data) =>{
        if (err) {
            console.log(err)
        }
        const second = data
        writeFile('./result-async.txt',  'ASYN TEXT FILE', (err, data) => {
            if (err){
                console.log(err)
            }
            console.log(data)
        })
    })
})

