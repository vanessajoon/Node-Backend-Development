const {readFile, writeFile, write} = require('fs')
console.log('Hello')

readFile('../FsModule/first.txt','utf8', (err, data) => {
    if (err){
        console.log(err)
    }
    const first = data
    readFile('../FsModule/first.txtt', 'utf8', (err, data) =>{
        if (err) {
            console.log(err)
        }
        const second = data
        writeFile('./result-async.txt',  'ASYN TEXT FILE', (err, data) => {
            if (err){
                console.log(err)
            }
            console.log('Done with this')
        })
    })
})
console.log('starting new task')

