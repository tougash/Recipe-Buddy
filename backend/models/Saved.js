const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SavedSchema = new Schema({
    userId: { type: Number, required: true },
    recipeId: { type: Number, required: true }
});

module.exports = mongoose.model('Saved', SavedSchema);