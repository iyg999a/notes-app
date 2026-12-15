const express = require('express');
const noteController = require('../controllers/note.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/Notes', authMiddleware.authMiddleware, noteController.getAllNotes);
router.post('/createNote',authMiddleware.authMiddleware, noteController.createNote);
router.put('/updateNote/:id',authMiddleware.authMiddleware, noteController.updateNote);
router.delete('/deleteNote/:id',authMiddleware.authMiddleware, noteController.deleteNote);
router.get('/Notes/:id', authMiddleware.authMiddleware, noteController.getNoteById);

module.exports = router;