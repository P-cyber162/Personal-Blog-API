import User from './../model/userModel.js';
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';

// USER TOEKN
const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    }) 
};

// SIGNUP USER
export const signup = async(req, res) => {
    try{
        const { username, email, password, confirmPassword} = req.body;
        const user = await User.create({
            username,
            email,
            password,
            confirmPassword
        });

        const token = signToken(user._id);

        res.status(201).json({
            status: 'success',
            token,
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email
                }
            }
        })

    }catch(err){
        res.status(400).json({
            status: 'fail',
            message: err.message
        })
        console.log(err.message);
    }
};

// LOGIN USER
export const  login = async(req, res) => {
    try{
        const {email, password } = req.body;

        if(!email || !password){
            return res.status(400).json({
                status: 'fail',
                message: 'Please provide your email and password'
            })
        };

        const user = await User.findOne({email}).select("+password");

        if(!user || !(bcryptjs.compare(password, user.password))){
            return res.status(401).json({
                status: 'fail',
                message: 'Incorect email or password'
            })
        };

        const token = signToken(user._id);

        res.status(200).json({
            status: 'success',
            token
        })

    }catch(err){
        res.status(500).json({
            status: 'fail',
            message: err.message
        })
    }
};

// PROTECT ROUTES
export const protect = async(req, res, next) => {
    try{
        //GET TOKEN
        let token;
        if(
            req.headers.authorization && req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        // CHECK IF TOKEN EXISTS
        if(!token){
            return res.status(401).json({
                status: 'fail',
                message: 'You are not logged in! Please log in to gain access'
            })
        };

        // DERIEVE DETAILS FROM TOKEN
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // FIND USER WITH DECODED ID
        const freshUser = await User.findById(decoded.id);

        if(!freshUser){
            return res.status(401).json({
                status: 'fail',
                message: 'User belonging to this token does not exist'
            })
        };
        // EQUATE FOUND USER TO REQUESTED USER
        req.user = freshUser;
        next();

    }catch(err){
        res.status(401).json({
            status: 'fail',
            message: 'Invalid or expired token!'
        })
    }
};