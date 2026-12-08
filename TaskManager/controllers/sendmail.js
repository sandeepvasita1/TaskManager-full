const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "selfcareofficil@gmail.com",
        pass: "whrj qasy cgvm vnhk"
    }
});

module.exports = transporter;