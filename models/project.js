const mongoose = require("mongoose");
const projectShema = new mongoose.Schema({
   
nom :{ 
 type : String,
 require: true,
},

about :{
    type:String
},

status: { 
    type: String, 
    default: "Disponible" 
}, 

phone: {
     type: Number
    }, 
email: { 
    type: String, 
    required: true, 
    trim: true 
}, 

github: {
     type: String
    }, 

linkedin: { 
    type: String
} 
});
   
module.exports = mongoose.model("project", projectShema);