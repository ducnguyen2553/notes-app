const Note = require("../models/note.model.js")

const AddNote = async (req, res) => {
    const { title, content, tags } = req.body;
    const userId = req.user.user._id;
    // console.log(req.user);

    if (!title) {
        return res.status(400).json({ error: true, message: "Title is required!" })
    }

    if (!content) {
        return res.status(400).json({ error: true, message: "Content is required!" })
    }

    try {
        const newNote = new Note({
            title,
            content,
            tags: tags || [],
            userId: userId
        });
        await newNote.save();

        return res.json({
            note: newNote,
            message: "Note added successfully!!"
        });
    } catch (error) {
        console.error("AddNote Error:", error);
        return res.status(500).json({
            error: true,
            message: "Internal Server Error"
        })
    }
}

const EditNote = async (req, res) => {
    const noteId = req.params.noteId;
    // console.log(noteId);
    const { title, content, tags, isPinned } = req.body;
    // const { user } = req.user;
    const userId = req.user.user._id;
    // console.log(req.user.user);

    if (!title && !content && !tags) {
        return res.status(400).json({
            error: true,
            message: "No changes provided"
        })
    };

    const note = await Note.findOne({ _id: noteId, userId })

    if (!note) {
        return res.status(404).json({ error: true, message: "Note not found!" })
    }

    if (title) note.title = title;
    if (content) note.content = content;
    if (tags) note.tags = tags;
    if (isPinned !== undefined) note.isPinned = isPinned;

    await note.save();

    return res.json({
        error: note ? false : true,
        note,
        message: note ? "Note updated successfully" : "Internal Server Error"
    })

}

const DeleteNote = async (req, res) => {
    const { noteId } = req.params;
    const userId = req.user.user._id;

    const note = await Note.findOneAndDelete({ _id: noteId, userId });
    // console.log(note); 

    if (!note) {
        return res.status(404).json({ error: true, message: "Note not found" });
    }

    res.json({
        error: note ? false : true,
        noteDelete: note,
        message: note ? "Note deleted successfully" : "Internal Server Error"
    });
}

const UpdatePin = async (req, res) => {
    const noteId = req.params.noteId;
    const { isPinned } = req.body
    const userId = req.user.user._id;


    const note = await Note.findOne({ _id: noteId, userId });

    if (!note) return res.status(404).json({ error: true, message: "Note note found!" })

    note.isPinned = isPinned;

    await note.save();

    return res.json({
        error: note ? false : true,
        note: note,
        message: note ? "Note Pinned successfully" : "Internal Server Error"
    });

}

const GetAllNotes = async (req, res) => {
    const userId = req.user.user._id;

    const notes = await Note.find({ userId });
    res.status(200).json({
        notes: notes,
        message: "Notes retrieved successfully!"
    })
}

//search
const SearchNote = async (req, res) => {
    const userId = req.user.user._id;
    // console.log(req.user.user._id);
    const { query } = req.query;
    // console.log(query);

    if (!query) {
        return res.status(400).json({
            error: true,
            message: "Search query is required!"
        })
    }

    try {
        const matchingNotes = await Note.find({
            userId: userId,
            $or: [
                { title: { $regex: new RegExp(query, "i") } },
                { content: { $regex: new RegExp(query, "i") } },
            ]
        });
        return res.status(200).json({
            error: true,
            notes: matchingNotes,
            message: "Notes matching the search query retrieved successfully"
        })
    } catch (error) {
        return res.status(500).json({
            error: true,
            message: "Internal Server Error"
        })
    };
}

module.exports = {
    AddNote,
    GetAllNotes,
    EditNote,
    DeleteNote,
    UpdatePin,
    SearchNote
}