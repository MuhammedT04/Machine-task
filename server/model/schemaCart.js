import mongoose  from "mongoose";

const cart = mongoose.Schema({
    id:{
        type:Number
    },
    prodectName:{
        type:String,
        required:true
    },
    quantity:{
        type:Number,
        required:true
    },
    price:{
        type:Number
    },
    image:{
        type:String
    }
})
export default mongoose.model("Cart", cart);
