const express=require('express');
const router=express.Router();
const { handlegetAllShortUrls } = require('../controllers/url');
const { restrictTo } = require('../middleware/auth');

router.get('/',  restrictTo(['NORMAL', 'ADMIN']), handlegetAllShortUrls);
router.get('/admin/urls',  restrictTo(['ADMIN']), handlegetAllShortUrls);
router.get("/signup",(req,res)=>{
    return res.render('signup')
})
router.get("/login",(req,res)=>{
    return res.render('login')
})
module.exports=router;