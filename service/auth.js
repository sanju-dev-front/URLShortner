const jwt = require('jsonwebtoken');
const secretKey = 'your-secret-key';

function setUser(user) {
    const payload = {
        _id: user._id,
        email: user.email,
        role: user.role,
        name: user.name,
    };

    return jwt.sign(payload, secretKey);
}

function getUser(token) {
    if (!token) {
        return null;
    }

    try {
        return jwt.verify(token, secretKey);
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
}

module.exports = { setUser, getUser };