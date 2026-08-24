const user=require('../models/user')
const URL=require('../models/url');
const { v4: uuidv4 } = require('uuid');
const { setUser } = require('../service/auth');
const handleUserSignUp=async (req,res)=>{
    const {name, email, password} = req.body;
    await user.create({
        name,
        email,
        password,
    })
     const result= await URL.find({})
    return res.render('home', { urls: result });
}
const handleUserLogin=async (req,res)=>{
    const {email, password} = req.body;
    const existingUser = await user.findOne({ email });
    if (!existingUser) {
        return res.render('login', { error: 'Invalid email or password' });
    }
    if (existingUser.password !== password) {
        return res.render('login', { error: 'Invalid email or password' });
    }
    const sessionId=uuidv4();

    const result = await URL.find({ userId: existingUser._id });
    setUser(sessionId, existingUser);
    res.cookie('uid', sessionId);
    return res.redirect('/');
}
module.exports = { handleUserSignUp, handleUserLogin };