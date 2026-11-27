import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, maxlength: 100 },
        email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150 },
        phone: { type: String, trim: true, maxlength: 20, default: "" },
        message: { type: String, required: true, trim: true, maxlength: 2000 },
    },
    { timestamps: true }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;