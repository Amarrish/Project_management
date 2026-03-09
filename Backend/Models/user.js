const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  username:{
    type:String,
    required:true,
    trim:true
  },

  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true
  },

  password:{
    type:String,
    required:true
  },

  role:{
    type:String,
    enum:["admin","member"],
    default:"member"
  },

  avatar:{
    url:{
      type:String,
      default:"https://avatar.iran.liara.run/public"
    },
    public_id:{
      type:String,
      default:null
    }
  },

  isVerified:{
    type:Boolean,
    default:false
  },

  resetPasswordToken:String,
  resetPasswordExpire:Date

},{
  timestamps:true
});

module.exports = mongoose.model("User",userSchema);