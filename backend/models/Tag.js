const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TagSchema = new Schema({
    tagId: { type: Number, required: true },
    name: { type: String, required: true }
});

module.exports = mongoose.model('Tag', TagSchema);