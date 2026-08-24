const express=require('express');
const router=express.Router();
const { handlegetAllShortUrls } = require('../controllers/url');

router.get('/', handlegetAllShortUrls);

router.get("/signup",(req,res)=>{
    return res.render('signup')
})
router.get("/login",(req,res)=>{
    return res.render('login')
})
module.exports=router;