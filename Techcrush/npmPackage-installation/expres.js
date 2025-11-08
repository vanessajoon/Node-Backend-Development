
const express= require('express')
const app = express()

// app.get('/', (req, res) =>{
//     res.send('Hello world from express')
// })

//using json formate with response using get
app.use(express.json());//for json body parsing
app.use(express.urlencoded({extended: true})) //for url-encoded body parsing
app.get('/', (req, res) =>{
    console.log(`Request Method: ${req.method}`)
    console.log(`Request URL: ${req.url}`)
    console.log(`Request Headers: ${JSON.stringify(req.headers)}`)
    const name = req.query.name || 'Vanessa';
    const age = req.query.age || 19
    res.json({message: `Hello ${name} You are ${age} years old`})

})


//Using POST
let postData = []
app.post('/', (req, res) =>{
    console.log(`Received request body: ${JSON.stringify(req.body)}`)
})
app.get('/posted-data', (req, res) => {
    res.send(postData)
})

app.get('/fetch-post', (req, res) =>{
    res.send(`
        <html>
            <body>
                <script>
                    fetch('/', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({title: 'foo', body: 'bar', userId: 1})
                    })
                        .then(response => response.json())
                        .then(data => console.log('Sucess:', data))
                        .catch((error) =>{
                            console.error('Error:', error)
                            })
                </script>
            </body>
        </html>
    `)
})






const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log('Server is running on port', PORT)
})

