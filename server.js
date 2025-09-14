const express = require('express')
const app = express()
const port = 3000

app.listen(port, () => {
  console.log(`Example app listening on port:http://localhost:${port}`)
})

// route
app.get('/', (req, res) => {
  console.log(req.query); 
  res.send('<h1>Hello World</h1>') 
})