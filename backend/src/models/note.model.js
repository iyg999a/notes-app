const mongoose = require('mongoose');


const noteSchema = new mongoose.Schema({
    title :{
        type : String,
        required : true
    },

    description : {
        type : String,
        required : true
    },

     owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
})

const noteModel = mongoose.model('note', noteSchema);

module.exports = noteModel;