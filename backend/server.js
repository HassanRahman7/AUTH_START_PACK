import express from 'express';
import userRoute from './routes/userRoute.js'
import 'dotenv/config';
import connectDB from './database/db.js';
const app=express();
const PORT= process.env.PORT ||3000;
app.use('/user',userRoute)

app.listen(PORT, '127.0.0.1', () => {
    connectDB();
    console.log(`Server is listening at PORT:${PORT} on IPv4`);
});