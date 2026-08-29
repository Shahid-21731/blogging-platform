const{default:mongoose}=require('mongoose'); //importing mongoose module

mongoose.schema({
    name:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    title:{type:String,required:true},
    rating:{type:String,required:true},
    description:{type:String,required:true},
    category:{type:String,required:true},
    count:{type:Number,required:true}
})

mongoose.model('products',productschema)
module.exports=mongoose.model('products',productschema)