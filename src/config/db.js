const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.mongo_URI);
        console.log(connection.connection.host);

    }catch(eroor){
        console.log(`Error: ${eroor.message}`);
    }

};
module.exports = connectDB;
