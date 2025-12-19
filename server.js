import app from './app.js'

import connectDB from './config/db.js';

const port = process.env.PORT;

const startServer = async() => {
    try{
        // CONNECT DB
        await connectDB();

        app.listen( port, '127.0.0.1', () => {
            console.log(`Server is running on port ${port}`);
        });
    }catch(err){
        console.log('ERROR: ', err.message);
    }
}

startServer();