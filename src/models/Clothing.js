const mongoose = require("mongoose")

const clothingSchema = new mongoose.Schema({
    name: String,
    imageUrl: String,
    type: String,   // Ao / Quan
    season: String  // He / Dong
})

module.exports = mongoose.model("Clothing", clothingSchema)