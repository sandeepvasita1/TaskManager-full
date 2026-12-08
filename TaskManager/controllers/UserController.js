// const Usermodel = require('../models/Usermodel');

// module.exports.registerUser = async (req, res) => {
//     try {

//         const username = req.body.username;

//         // First file
//         const file = req.files.myfile[0];

//         let imgname = file.filename;
//         let imgurl = file.path;

//         // Second file
//         const doc = req.files.mydoc[0];

//         let docname = doc.filename;
//         let docurl = doc.path;

//         const user = new Usermodel({
//             username,
//             imgname,
//             imgurl,
//             docname,
//             docurl
//         });

//         await user.save();

//         res.status(201).json({
//             message: 'User registered successfully',
//             user
//         });

//     }
//     catch (error) {
//         res.status(500).json({
//             message: 'Error registering user',
//             error: error.message
//         });
//     }
// };


// module.exports.getAllUsers = async (req, res) => {
//     try {
//         const users = await Usermodel.find();
//         return users;

//     } catch (error) {
//         res.status(500).json({
//             message: 'Error fetching users',
//             error: error.message
//         });
//     }
// };

const UserModel = require('../models/UserModel')


module.exports.registerUser = async (req, res) => {

    try {

        let data = req.body

        console.log(data)

        // Check required fields
        if (!data.name || !data.contact || !data.email ||
            !data.password || !data.confirmPassword) {

            return res.status(400).send({
                status: false,
                msg: "All fields are required"
            })
        }

        // Check password
        if (data.password !== data.confirmPassword) {

            return res.status(400).send({
                status: false,
                msg: "Password does not match"
            })
        }

        // Check existing email
        let existingUser = await UserModel.findOne({
            email: data.email
        })

        if (existingUser) {

            return res.status(400).send({
                status: false,
                msg: "Email already registered"
            })
        }

        // Encrypt password
       

        // Create user
        let user = new UserModel({
            name: data.name,
            contact: data.contact,
            email: data.email,
            password: hashPassword
        })

        await user.save()

        return res.status(201).send({
            status: true,
            msg: "Registration Successfully",
            data: {
                name: user.name,
                contact: user.contact,
                email: user.email
            }
        })

    }
    catch (error) {

        return res.status(500).send({
            status: false,
            msg: error.message
        })

    }

}
