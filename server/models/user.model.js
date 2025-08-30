
const mongoose = require('mongoose'); // Erase if already required

// Declare the Schema of the Mongo model
var userSchema = new mongoose.Schema({
    fullName: {
        type: String,
    },
    email: {
        type: String,

    },
    password: {
        type: String,

    },
}, { timestamps: true });

//Export the model
module.exports = mongoose.model('User', userSchema);