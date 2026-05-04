const {default:mongoose}=require("mongoose");
const usersSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,

    },
    age:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        numberOne:{
            type:String,
            required:true,
            unique:true
        },
        numberTwo:{
            type:String,
            required:true,
            unique:true
        }
    },
    skills:{
        type:[String]

    }


},{timestamps:true})

module.exports=mongoose.model("User",usersSchema)