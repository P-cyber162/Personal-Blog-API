import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
    authorId: {
        type: mongoose.Schema.ObjectId, 
        ref: 'User',
        required: [true, 'A author must be provided']
    },
    author: {
        type: String,
        trim: true,
        required: [true, 'Author name must provided']
    },
    title: {
        type: String,
        trim: true,
        unique: true,
        required: [true, "A title must be provided"]
    },
    content: {
        type: String,
        trim: true, 
        required: [true, 'A content must be provided']
    },
    createdAt:{
        type: Date,
        default: Date.now()
    },
    updatedAt:{
        type: Date,
        default: Date.now()
    }
},
{ timestamps: true, toJSON: { virtuals: true, transform(doc, ret) {
      delete ret.authorId; // remove authorId from the JSON response
      return ret;
  }}}
);

const Blog = mongoose.model('Blog', blogSchema);

export default Blog;