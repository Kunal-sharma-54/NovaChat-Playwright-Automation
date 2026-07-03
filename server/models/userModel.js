const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    pic: {
      type: String,
      default: "https://api.dicebear.com/9.x/initials/svg?seed=User",
    },
  },
  {
    timestamps: true,
  },
);

userSchema.methods.matchPassword = async function (enterPassword) {
  return await bcrypt.compare(enterPassword, this.password);
};

userSchema.pre('save',async function (next) {
  if(!this.isModified("password")){
    return next()
  }
  this.password = await bcrypt.hash(this.password,10);
})

const User = mongoose.model("User",userSchema)

module.exports = User;