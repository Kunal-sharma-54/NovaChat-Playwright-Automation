require('dotenv').config();

const testData = {
    users: {
        receiver :{
            name: process.env.RECEIVER_NAME,
            email : process.env.RECEIVER_EMAIL,
        }
    },

    message :{
        simple: 'hello from kunal--1'
    }
};

module.exports = {testData};