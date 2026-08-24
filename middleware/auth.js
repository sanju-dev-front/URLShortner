const { getUser } = require('../service/auth');

async function restricttologgedinuseronly(req, res, next) {
    const sessionId = req.cookies?.uid;  
    if (!sessionId) {
        return unauthenticatedResponse(req, res);
    }
   const user= getUser(sessionId);
    if (!user) {
        return unauthenticatedResponse(req, res);
    }
    req.user = user;
    next();
}

function unauthenticatedResponse(req, res) {
    if (req.method === 'GET') {
        return res.redirect('/login');
    }
    return res.status(401).json({ error: 'Please log in first' });
}

module.exports = { restricttologgedinuseronly };