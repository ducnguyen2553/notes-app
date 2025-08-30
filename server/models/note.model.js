
const mongoose = require('mongoose'); // Erase if already required

// Declare the Schema of the Mongo model
var noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    tags: {
        type: [String],
        default: []
    },
    isPinned: {
        type: Boolean,
        default: false
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

//Export the model
module.exports = mongoose.model('Note', noteSchema);