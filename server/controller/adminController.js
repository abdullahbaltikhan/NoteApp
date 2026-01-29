const userModel = require('../model/userModel');

const getAllUser = async(req, res) => {
    try {
        const getAllUser = await userModel.find()
        res.json(getAllUser)
    } catch (error) {
        res.status(500).send(error.message)
    }
}





module.exports =  getAllUser ;