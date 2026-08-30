const express=require('express');
const path=require('path');
const cookieParser=require('cookie-parser');

// Import routes
const urlRoutes=require('./routes/url');
const userRoute=require('./routes/user');
const staticRouter=require('./routes/staticRouter');

const { connectDB } = require('./connect');
const { checkForAuthentication, restrictTo } = require('./middleware/auth');

const app=express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkForAuthentication);

// routes
app.use('/url', restrictTo(['NORMAL', 'ADMIN']), urlRoutes);
app.use('/', staticRouter);
app.use('/user', userRoute );

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

connectDB('mongodb://localhost:27017/short-url').then(()=>{
    console.log('Connected to MongoDB');
}).catch((err)=>{
    console.log('Error connecting to MongoDB', err);
});

const port=8001;

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})