import mongoose from "mongoose";
const NoteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
        default: "",    
    },

    categories: {
        type: [String],
        default: [],
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
},{
    timestamps: true,
});
// 🔥 Index for faster user-based queries
NoteSchema.index({ user: 1 });
const Note = mongoose.model("Note", NoteSchema);
export default Note;
