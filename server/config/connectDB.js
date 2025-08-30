const mongoose = require("mongoose");

const connectDB = () => {
    try {
        mongoose.connect(process.env.MONGO_API);
        console.log("mongoDB is connected...");
    } catch (err) {
        console.log(err);
    }
}

module.exports = connectDB;