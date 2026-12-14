const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    childName: {
      type: String,
      required: true,
      trim: true
    },
    ageGroup: {
      type: String,
      enum: ['2-3', '4-6', '7-9'],
      default: '4-6'
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);