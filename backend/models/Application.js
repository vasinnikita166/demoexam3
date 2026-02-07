const { Schema, model } = require('mongoose')

const Application = new Schema({
    adress: {
        type: String,
        uniqued: true,
        required: true
    },
    password: {
        type: String,
        required: true      
    },
    fio: {
        type: String,
        required: true     
    },
    
    phone: {
        type: String,
        required: true           
    },
    email: {
        type: String,
        required: true     
    }
    
})

module.exports = model('Application', Application)