const express = require("express");
const { AddNote, GetAllNotes, EditNote, DeleteNote, UpdatePin, SearchNote } = require("../controllers/note.controller");
const { authenticateToken } = require("../middleware/authenticate.js");

const router = express.Router();

router.post("/create", authenticateToken, AddNote);
router.get("/", authenticateToken, GetAllNotes);
router.put("/edit/:noteId", authenticateToken, EditNote);

router.put("/update-note-pinned/:noteId", authenticateToken, UpdatePin);
router.get("/search-notes/", authenticateToken, SearchNote);

router.delete("/delete/:noteId", authenticateToken, DeleteNote);

module.exports = router;