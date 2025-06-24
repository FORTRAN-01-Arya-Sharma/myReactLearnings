import mongoose from "mongoose"

const patientSchema = new mongoose.Schema({
name:{
  type:String,
  required: true
},
diagonsedWith:{
  type:String,
  required: true
},

address:{
  type:String,
  required: true
},
age:{
  type:Number,
  required: true
},
bloodGroupe:{
  type:String,
  enum:["A positive", "B positive", "B negative", "AB positive", "AB negative", "O positive","O negative"],
  default:"O positive"
},
gender:{
  type:String,
  enum:["M","F","O"],
  requied: true
},
admittedIn:{
  type:mongoose.Schema.Types.ObjectId,
  ref:'Hospital',
},

},
{timestamps:true})

export const Patient = mongoose.model("Patient",patientSchema);