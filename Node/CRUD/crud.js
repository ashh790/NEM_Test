const mongoose = require('mongoose');

const empSchema = mongoose.Schema({
    rollno:{
        type:Number,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    course:{
        type:String,
        required:true
    },
},{timestamps:true});


const empModel = mongoose.model('stud', empSchema);
connectDB();
async function insertEmp(){
try{
const data= new empModel({
    rollno:1,
    name:"Ashraf",
    email:"ashraf@example.com",
    course:"Computer Science"
});
const result = await data.save();
console.log(result);
}catch(err){
    console.log(err);
}
}
insertEmp();



