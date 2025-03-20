const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// productId, emailid, quanitty, and delivery date
const ReviewSchema = new Schema({
    rating: {type: Number},
    comment: {type: String},
    userId: {type: Number},

});

module.exports = mongoose.model('Review', ReviewSchema);
