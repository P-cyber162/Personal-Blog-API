import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import validator from 'validator';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        trim: true,
        required: [true, 'A username must be required']
    },
    email: {
        type: String,
        lowercase: true,
        unique: true,
        validate: {
            validator: validator.isEmail,
            message: "Invalid Email"
        }
    },
    password: {
        type: String,
        select: false,
        required: [true, 'A password must be provided']
    },
    confirmPassword: {
        type: String,
        required: [true, 'Please confirm your password'],
        validate: {
            validator: function(value){
                return value === this.password;
            }
        }
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
});

userSchema.pre('save', async function () {
    if(!this.isModified('password')) return next();

    this.password = bcryptjs.hash(this.password, 12);
    this.confirmPassword = undefined;
});

userSchema.methods.correctPassword = async function (candidatePassword) {
    bcryptjs.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;