const { nanoid } = require('nanoid');

const URL=require('../models/url');

const handleGenerateNewShortUrl =async (req,res) => {
    const body = req.body;
    if(!body.url) return res.status(400).json({error: 'url is required'});
const shortId = nanoid(8);
await URL.create({
    shortId,
    redirectUrl: req.body.url,
    visitHistory: [],
    createdBy: req.user._id
})
res.json({shortId});
}
const handleGetShortUrl = async (req, res) => {
    const shortId = req.params.shortId;
    try {
        const url = await URL.findOneAndUpdate(
            { shortId },
            { $push: { visitHistory: { timestamp: Date.now() } } }
        );
        console.log('found url:', url);
        if (!url || !url.redirectUrl) {
            return res.status(404).json({ error: 'URL not found' });
        }
        console.log('redirecting to:', url.redirectUrl);
        return res.redirect(url.redirectUrl);
    } catch (err) {
        console.error('Error fetching/updating URL:', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
const handleanalytyicsShortID = async (req, res) => {
    const shortId = req.params.shortId; 
   const result= await URL.findOne({ shortId })
    return res.json({message: 'analytics for shortId', totalClicks: result.visitHistory.length, visitHistory: result.visitHistory });
}
const handlegetAllShortUrls = async (req, res) => {
    const result= await URL.find({})
return res.render('home', { urls: result });
}

module.exports = { handleGenerateNewShortUrl, handleGetShortUrl, handleanalytyicsShortID, handlegetAllShortUrls };