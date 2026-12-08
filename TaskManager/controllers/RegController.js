const Reg = require("../models/Regmodel");
const transporter = require("./sendmail");
// Save Data
const register = async (req, res) => {
  try {
    const { name, email, concact, pass } = req.body;

    // Generate 6 digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000);

    // Save User
    const data = new Reg({
      name,
      email,
      concact,
      pass,
      status: false,
      otp,
    });

    await data.save();

    const verifyLink = `http://localhost:5173/verify/${data._id}`;

    // Email Details
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Self-Care Email Verification",
      html: `
                <h2>Welcome to Self-Care!</h2>
                <p>Hello ${name},</p>
                <p>Thank you for registering.</p>
                <p>Your OTP is: <b>${otp}</b></p>
                <p>This OTP is valid for 5 minutes.</p>
                <a href="${verifyLink}"
                   style="background:#0284c7;color:white;padding:12px 20px;text-decoration:none;border-radius:8px;">
                   Verify Your Email
                </a>
                <p>Click the button to open the OTP verification page.</p>
            `,
    };

    // Send Email
    await transporter.sendMail(mailOptions);

    res.status(201).json({
      message: "Registration successful! Please check your email.",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error registering user",
      error: error.message,
    });
  }
};

// Get All Users
const getAllReg = async (req, res) => {
  try {
    const data = await Reg.find().select("-pass -otp");
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const verifyOTP = async (req, res) => {
    try {
        const { id } = req.params;
        const { otp } = req.body;

        const user = await Reg.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            });
        }

        if (user.status === true) {
            return res.json({
                message: "Email already verified!"
            });
        }

        if (Number(otp) !== user.otp) {
            return res.status(400).json({
                message: "Invalid OTP!"
            });
        }

        user.status = true;
        user.otp = undefined;

        await user.save();

        res.json({
            message: "Email verified successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { register, getAllReg,verifyOTP };