import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  username:{
    type: String,
    required: true,
  },
    password:{
        type: String,
        required: true,
    },
    googleId: {
      type: String,
      sparse: true
  },
    list: [{
      type:  mongoose.Types.ObjectId,
        ref: 'Task'
    }]
    
});

const User = mongoose.model('User', userSchema);
export default User;