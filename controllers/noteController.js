import Note from "../models/Note.js";

const createNote = async (req, res) => {
    try {
        const { title, description, categories } = req.body;
        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }
        const note = await Note.create({
            title,
            description,
            categories: Array.isArray(categories) ? categories : [],
            user: req.user._id,
        });
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, categories } = req.body;

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        if (note.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        if (title !== undefined) note.title = title;
        if (description !== undefined) note.description = description;
        if (categories !== undefined && Array.isArray(categories)) {
            note.categories = categories;
        }

        const updatedNote = await note.save();

        res.status(200).json(updatedNote);

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        if (note.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }
        await Note.findByIdAndDelete(id);
        res.status(200).json({ message: "Note deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

export { createNote, getNotes, updateNote, deleteNote };