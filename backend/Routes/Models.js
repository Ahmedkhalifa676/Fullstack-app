const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true // إجباري
    },
    age: {
        type: Number,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    is_examined: {
        type: Boolean,
        default: false // القيمة الافتراضية "لم يتم الكشف"
    },
    appointment: {
        type: Date,
        required: true
    }
}, { timestamps: true }); // هذه الإضافة ستسجل تلقائياً متى تم إنشاء أو تعديل السجل

module.exports = mongoose.model("Patient", patientSchema);