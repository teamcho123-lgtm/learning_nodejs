const express = require('express');
const router = express.Router()
const { getHomePage, getABC, getTest } = require('../controllers/homeControllers');

router.get('/', getHomePage);
router.get('/abc', getABC);
router.get('/test', getTest);

module.exports = router;
