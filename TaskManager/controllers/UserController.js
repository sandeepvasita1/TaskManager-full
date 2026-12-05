const Usermodel = require('../models/Usermodel');

module.exports.registerUser = async (req, res) => {
    try {

        const username = req.body.username;

        // First file
        const file = req.files.myfile[0];

        let imgname = file.filename;
        let imgurl = file.path;

        // Second file
        const doc = req.files.mydoc[0];

        let docname = doc.filename;
        let docurl = doc.path;

        const user = new Usermodel({
            username,
            imgname,
            imgurl,
            docname,
            docurl
        });

        await user.save();

        res.status(201).json({
            message: 'User registered successfully',
            user
        });

    }
    catch (error) {
        res.status(500).json({
            message: 'Error registering user',
            error: error.message
        });
    }
};


module.exports.getAllUsers = async (req, res) => {
    try {
        const users = await Usermodel.find();
        return users;

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching users',
            error: error.message
        });
    }
};