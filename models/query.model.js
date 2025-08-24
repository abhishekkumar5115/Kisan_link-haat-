const {Schema,model} = require("mongoose");

const querySchema = new Schema({
    name:{
        type: String,
    },
    email:{
        type: String,
        required: true,
    },
    category:{
        type: String,
    },
    message:{
        type: String,
    },
    sender:{
        type: Schema.Types.ObjectId,
        ref:"farmer" 
    },
},{timestamps: true});

const query = model("query",querySchema);

module.exports = query;