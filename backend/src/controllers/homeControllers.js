const connection = require('../config/database');

const getHomePage = (req, res) => {
    return res.render('home.ejs')
}

const getABC = (req, res) => {
    res.send('hello ABC vs xyz')
}

const getTest = (req, res) => {
    res.render('sample.ejs')
}

const getCreateUser = (req, res) => {
    console.log(req.body)
    // let email = req.body.email
    // let name = req.body.name
    // let city = req.body.city

    let { email, name, city } = req.body

    console.log("email = ", email, " name = ", name, " city = ", city)

    connection.query(
        `INSERT INTO Users (email, name , city)
        VALUES (?, ? , ?)`,
        [email, name, city],
        function (err, results) {
            console.log(results)
            res.send('Create user ok')
        }
    )
}

module.exports = {
    getHomePage,
    getABC,
    getTest,
    getCreateUser
}