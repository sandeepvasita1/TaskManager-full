const mongoose = require('mongoose');

const regSchema = new mongoose.Schema({

    name: String,    
    email :String,
    concact: String,
    pass :String,
    status: Boolean,
    otp:Number,
});  

module.exports = mongoose.model('reg', regSchema);