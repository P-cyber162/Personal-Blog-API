import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const DB = process.env.DATABASE_URL.replace(
    '<PASSWORD>', process.env.DATABASE_PASSWORD
);

const connectDB = async () => {
    try{
        await mongoose.connect(DB);
        console.log('DB connection succesful');
    }catch(err){
        console.log('DB connection failed: ', err.message);
        process.exit();
    }
};

export default connectDB;