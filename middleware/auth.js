const { getUser } = require('../service/auth');

function getTokenFromRequest(req) {
    const authorizationHeaderValue = req.headers['authorization'];
    if (authorizationHeaderValue && authorizationHeaderValue.startsWith('Bearer ')) {
        return authorizationHeaderValue.split('Bearer ')[1].trim();
    }

    if (req.cookies && req.cookies.uid) {
        return req.cookies.uid;
    }

    return null;
}

function checkForAuthentication(req, res, next) {
    req.user = null;
    const token = getTokenFromRequest(req);
    if (!token) return next();

    const user = getUser(token);
    if (!user) return next();

    req.user = user;
    next();
}

function restrictTo(roles) {
    return (req, res, next) => {
        if (!req.user ) {
            return res.redirect('/login');
        }
        if(!roles.includes(req.user.role)) {
            return res.end('Access denied');
        }
        next();
    }
}

module.exports = { checkForAuthentication, restrictTo };