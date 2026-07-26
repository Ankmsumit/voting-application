const mongoose = require('mongoose');
//const { type } = require('node:os');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: { 
        type: String,
        required: true
    },
    age: {
        type:Number,
        required: true
    },
    mobile: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    aadharcard: {
          type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['voter', 'admin'],
        required: true,
        default: 'voter'
    },
    isVoted: {
        type: Boolean,
        default: false
    }
});


// Hash password before saving
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
   try{
    const isMatch = await bcrypt.compare(candidatePassword, this.password);
    return isMatch;
   }catch(error){
         throw error;
   }
};



const User = mongoose.model('User', userSchema);

module.exports = User;