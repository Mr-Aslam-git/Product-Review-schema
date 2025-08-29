const mongoose = require("mongoose");



// ---------------- Product Schema ----------------
const productSchema = new mongoose.Schema({
name: {
type: String,
required: true,
trim: true
},
category: {
type: String,
required: true,
enum: ["electronics", "fashion", "home", "books"]
},
price: {
type: Number,
required: true,
min: 1
},
inStock: {
type: Boolean,
default: true
},
releaseDate: {
type: Date
},
reviews: [
{
type: mongoose.Schema.Types.ObjectId,
ref: "Review"
}
]
});


// ---------------- Models ----------------
const Product = mongoose.model("Product", productSchema);
const Review = mongoose.model("Review", reviewSchema);


module.exports = { Product, Review };