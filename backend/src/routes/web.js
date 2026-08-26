const express = require('express');
const router = express.Router()
const { getHomePage, getABC, getTest, getCreateUser } = require('../controllers/homeControllers');

router.get('/', getHomePage);
router.get('/abc', getABC);
router.get('/test', getTest);

router.post('/create-user', getCreateUser);

module.exports = router;
