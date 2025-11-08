const { error } = require('console');
// const http = require('http')
// const server = http.createServer((req, res) => {
//     // res.writeHead(200, {"content-type": "text/plain"});
//     // res.end("Welcome to Tech Crush Backend server")

//     // Handling Request
//     if (req.url === "/"){
//         res.writeHead(200, {"content-type": "application/json"})
//         res.end(JSON.stringify({message: "Home Route"}))
//     }
//     else if (req.url === "/students"){
//         res.writeHead(200, {"content-type": "application/json"});
//         res.end(JSON.stringify([
//             {id: 1, name: "Micheal"},
//             {id: 1, name: "Micheal"}
//         ]))
    
//     }
//     else{
//         res.writeHead(404, {"content-type": "application/json"})
//         res.end(JSON.stringify({error: "Route Not Found"}))
//     }

// })

// server.listen(3000, ()=> {
//     console.log('server is running')
// })

const http = require('http')
const server = http.createServer((req, res) => {
    // res.writeHead(200, {"content-type": "text/plain"});
    // res.end("Welcome to Tech Crush Backend server")

    // Handling Request
    if (req.url === "/"){
        res.writeHead(200, {"content-type": "application/json"})
        res.end(JSON.stringify({message: "Home Route"}))
    }
    else if (req.url === "/vanessa"){
        res.writeHead(200, {"content-type": "application/json"});
        res.end(JSON.stringify([
            {id: 1, name: "Vanessa"},
            {id: 2, age: 19}
        ]))      
    }
    else if(req.url === "/skills"){
        res.writeHead(200, {"content-type": "application/json"})
        res.end(JSON.stringify([
            {id: 1, skill: "UIUX"},
            {id: 2, skill: "Frontend Development"}
        ]))
    }
    else{
        res.writeHead(404, {"content-type": "application/json"})
        res.end(JSON.stringify({error: "Sorry Route Not Found"}))
    }

})

server.listen(3000, ()=> {
    console.log('server is running')
})