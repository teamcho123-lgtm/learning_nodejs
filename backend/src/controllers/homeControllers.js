const getHomePage = (req, res) => {
    res.send('hello world')
}

const getABC = (req, res) => {
    res.send('hello ABC vs xyz')
}

const getTest = (req, res) => {
    res.render('sample.ejs')
}

module.exports = {
    getHomePage,
    getABC,
    getTest
}