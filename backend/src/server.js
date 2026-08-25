const express = require('express')
const path = require('node:path');

require('dotenv').config({ path: path.resolve(__dirname, '../../.env') })

const app = express()
const port = process.env.PORT || 8888;
const hostname = process.env.HOST_NAME;

console.log(`Hello ${process.env.PORT}`)

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.get('/', (req, res) => {
    res.send('hello world')
})

app.get('/abc', (req, res) => {
    res.send('hello ABC')
})

app.get('/test', (req, res) => {
    res.render('sample.ejs')
})

app.listen(port, hostname, () => {
    console.log(`example app listening on port ${port}`)
})
