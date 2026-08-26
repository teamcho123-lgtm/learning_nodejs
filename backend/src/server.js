const express = require('express')
const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') })
const webRoutes = require('./routes/web');

const configViewEngine = require('./config/viewEngine')
const app = express()
const port = Number(process.env.PORT) || 8888;
const hostname = process.env.HOST_NAME;
const connection = require('./config/database');

console.log(`Hello ${process.env.PORT}`)

//config req.body
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//cònfig static file
configViewEngine(app)

//khai bao route
app.use('/', webRoutes)

// connection.query(
//     'SELECT * FROM `Users`',
//     function (err, results, fields) {
//         console.log(results)
//     }
// )

app.listen(port, hostname, (error) => {
    if (error) {
        console.error(`Unable to start server: ${error.message}`)
        return
    }

    console.log(`example app listening on port ${port}`)
})
