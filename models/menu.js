const mongoose=require("mongoose");
const menuItemsSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            unique:true,
            required:true
        },
        price:{
            type:Number,
            // unique:true,
            required:true
        },
        taste:{
            type:String,
            // unique:true,
            enum:['sweet','spicy','sour'],
            required:true
        },
        is_drink:{
            type:Boolean,
            // unique:true,
            default:false,
            required:true
        },
        ingredients:{
            type:[String],
            // unique:true,
            default:[],
            required:true
        },
        num_sales:{
            type:Number,
            default:0,
            // unique:true,
            required:true
        }
    }
);

// Create model
const menu=mongoose.model('menu',menuItemsSchema);
module.exports=menu;