const fs = require('fs');
fs.readFile('./index.txt', 'utf8', (err, data) =>{
    if (err){
        console.log(err)
    }
    console.log(data)
})

fs.writeFile('./index.txt', 'Hello I am a backend student', (err, data) =>{
    if (err){
        console.log(err)
    }
    console.log(data)
})
fs.appendFile('./index.txt', 'Congratulations', (err, data) =>{
    if (err){
        console.log(err)
    }
    console.log(`Appended successfully ${data}`)
   
})

fs.unlink('./example.txt', (err, data)=>{
    if (err) {
        console.log(err)
    }
    console.log(`File deleted successfully ${data}`)
})

fs.mkdir('Folder', (err, data) => {
    if (err){
        console.log(err)
    }
    console.log(`Folder created successfully`)
})

fs.readdir('./Folder', (err, data) => {
    if (err){
        console.log(err)
    }
    console.log(`All files in directory read ${data}`)
})