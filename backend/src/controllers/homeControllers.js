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
    res.send('creat new users')
}

module.exports = {
    getHomePage,
    getABC,
    getTest,
    getCreateUser
}