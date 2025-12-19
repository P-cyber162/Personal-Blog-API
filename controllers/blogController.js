import Blog from './../model/blogModel.js';

// CREATE BLOGS
export const createBlog = async(req, res) => {
    try{
        const { title, content} = req.body;
        const blog = await Blog.create({
            authorId: req.user._id,
            author: req.user.username,
            title,
            content
        });

        res.status(201).json({
            status: 'success',
            data: {
                blog
            }
        });

    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        })
        console.log(err);
    }
};

// GET A BLOG BY ID
export const getBlog = async(req, res) => {
    try{
        const blog = await Blog.findOne({
            _id: req.params.id,
            authorId: req.user._id 
        }, { _id: 0 });

        if (!blog) {
            return res.status(404).json({
                status: 'fail',
                message: 'Blog post not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                blog 
            }
        })
    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        })
    }
};

// GET ALL BLOGS 
export const getAllBlogs = async(req, res) => {
    try{
        const blogs = await Blog.find({authorId: req.user._id}, { _id: 0 });

        res.status(200).json({
            status: 'success',
            results: blogs.length,
            data: {
                blogs
            }
        })

    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        })
    }
};

// UPDATE BLOG
export const updateBlog = async (req, res) => {
    try{
        const { title, content } = req.body;

        const newBlog = await Blog.findByIdAndUpdate(
            {_id: req.params.id, authorId: req.user._id},
            { title, content},
            {new: true, runValidators: true}
        ); 

        if (!newBlog) {
            return res.status(404).json({
                status: 'fail',
                message: 'Blog post not found'
            });
        };

        res.status(200).json({
            status: 'success',
            data: {
                newBlog
            }
        })

    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        })
    }
};

// DELETE BLOG
export const deleteBlog = async(req, res) => {
    try{
           const blog = await Blog.findOneAndDelete(
            {_id: req.params.id, authorId: req.user._id}
        );

        if (!blog) {
            return res.status(404).json({
                status: 'fail',
                message: 'Blog post not found'
            });
        };

        res.status(200).json({
            status: 'success',
            message: 'Blog deleted successfully'
        })

    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
};

// GET ALL PUBLIC BLOGS 
export const getAllPublicBlogs = async(req, res) => {
    try{
        const blogs = await Blog.find({}, { _id: 0 });

        res.status(200).json({
            status: 'success',
            results: blogs.length,
            data: {
                blogs
            }
        })

    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        })
    }
};

