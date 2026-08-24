const express = require('express');
const { handleGenerateNewShortUrl,handleGetShortUrl,handleanalytyicsShortID } = require('../controllers/url');

const router = express.Router();

router.post('/', handleGenerateNewShortUrl);
router.get('/:shortId', handleGetShortUrl);
router.get('/analytics/:shortId', handleanalytyicsShortID);

module.exports = router;