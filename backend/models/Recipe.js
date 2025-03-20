const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const RecipeSchema = new Schema({
    tname: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    description: { type: String },
    prepTime: { type: Number, required: true },
    cookTime: { type: Number, required: true },
    serves: { type: Number, required: true },
    instructions: { type: [String], required: true },
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }]
});

module.exports = mongoose.model('Recipe', RecipeSchema);