const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    username: String,    
    imgname :String,
    imgurl: String,
    docname :String,
    docurl: String,
});

module.exports = mongoose.model('User', userSchema);