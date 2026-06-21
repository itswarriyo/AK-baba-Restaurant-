const mongoose = require("mongoose");

const enquerySchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true
    },

    phone: {
        type: String,
        trim: true
    },

    date: {
        type: String,
        trim: true
    },
    time: {
        type: String,
        trim: true
    },
      message: {
        type: String,
        trim: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Hotel-Response", enquerySchema);