const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is mandatory'],
        trim: true,
        minlength: [3, 'Name atleast consist of 3 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is mandatory'],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Valid email is required']
    },
    password: {
        type: String,
        required: [true, 'Password is mandatory'],
        minlength: [6, 'Password atleast consist of 6 characters']
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);