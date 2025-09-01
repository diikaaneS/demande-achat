const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true }, // identifiant venant du service externe
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
