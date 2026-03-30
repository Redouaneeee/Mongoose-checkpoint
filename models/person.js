const mongoose = require('mongoose');


const personSchema = new mongoose.Schema({
 
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    default: 0
  },
  

  favoriteFoods: {
    type: [String],
    default: []
  }
}, {
  timestamps: true 
});


const Person = mongoose.model('Person', personSchema);
module.exports = Person;