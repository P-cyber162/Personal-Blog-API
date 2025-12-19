import express from 'express';
import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';

const app = express();
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/blogs', blogRoutes);

// GLOBAL ERROR MIDDLEWARE
app.use((err, req, res, next) => {
    res.status(500).json({
        status: 'fail',
        message: `Internal Server Error! ${err.message}`
    })
    //console.log(err.message);
})

export default app;