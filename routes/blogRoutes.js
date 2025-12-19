import express from 'express';
import { protect } from '../controllers/authController.js';
import {
    getAllBlogs, 
    getBlog, 
    createBlog, 
    updateBlog, 
    deleteBlog,
    getAllPublicBlogs
} from './../controllers/blogController.js'

const router = express.Router();

router
    .route('/public')
    .get(getAllPublicBlogs)


router.use(protect); 

router
    .route('/')
    .post(createBlog)
    .get(getAllBlogs)

router
    .route('/:id')
    .get(getBlog)
    .patch(updateBlog)
    .delete(deleteBlog) 

export default router;
    