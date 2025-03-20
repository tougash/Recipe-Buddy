const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const IngredientSchema = new Schema({
    recipe: { type: mongoose.Schema.Types.ObjectId, ref: "Recipe", required: true },
    name: { type: String, required: true },
    measurement: { type: String, required: true },
    value: { type: Number, required: true }
});

module.exports = mongoose.model('Ingredient', IngredientSchema);