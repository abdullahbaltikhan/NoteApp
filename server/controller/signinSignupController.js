const bycript = require('bcrypt');
const jwt = require('jsonwebtoken');
// const SCRET_KY = "NOTEAURHBLOG";
// include file

const userModel = require('../model/userModel');

const signup = async(req, res) => {
    try {
        const {name, email, password, role } = req.body;

        const chackEmail = await userModel.findOne({ email:email });

        if (chackEmail) {
           return res.status(400).json({message:"User alredy exists"});
        }

        const hashPassword = await bycript.hash(password, 10);

        let newUser = new userModel({
            name:name,
            email:email,
            role: role && role === 'admin' ? 'admin' : 'user',
            password:hashPassword,
        })
        savUser = await newUser.save();

        const token = jwt.sign({email:newUser.email, id:newUser._id}, process.env.SCRET_KY);
        res.json({user: savUser, token:token});
    } catch (error) {
        res.status(500).send(error.message)
    }
}



const signin = async(req, res) => {
    try {
        // console.log(req.body);

        const { email, password} = req.body;

        const existingUser = await userModel.findOne({ email:email });

        if (!existingUser) {
            res.status(404).json({message:"User email not found"});
        }

        const comparePassword = await bycript.compare(password, existingUser.password);

        if (!comparePassword) {
            res.status(400).json({message: "Invalid user credentials"})
        }

        const token = jwt.sign({email:existingUser.email, id:existingUser._id, role: existingUser.role}, process.env.SCRET_KY);

        // res.json({user: existingUser, token:token});

        res.json({
            user: {
                id: existingUser._id,
                email: existingUser.email,
                name: existingUser.name,
                role: existingUser.role,
            },
            token: token
        });

    } catch (error) {
        res.status(500).send(error.message)
    }
}




module.exports = { signup, signin };