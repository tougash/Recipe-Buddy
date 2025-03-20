const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaggedSchema = new Schema({
    tagId: { type: Number, required: true },
    recipeId: { type: Number, required: true }
});

module.exports = mongoose.model('Tagged', TaggedSchema);