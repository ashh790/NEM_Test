const mongoose = require('mongoose');
const connectDB = async ()=>{
    mongoose.connect('mongodb://localhost:27017/ashrafdb')
        .then((result) => {
            console.log("Connected");
        }).catch((err) => {
            log(err);
        });
};

module.exports = {connectDB};