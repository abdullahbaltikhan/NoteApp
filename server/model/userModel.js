const mongoose = require('mongoose');

const userModelSchema = new mongoose.Schema({
    name: {type:String, required: true},
    email: {type:String, required: true},
    password: {type:String, required: true},
    
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
},{
    timestamps: true,
});

const UserModel = mongoose.model('userModel', userModelSchema)

module.exports = UserModel