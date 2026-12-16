const jwt = require('jsonwebtoken');
const noteModel = require('../models/note.model');


async function createNote(req, res) {
    const {title, description} = req.body;


    const note = await noteModel.create({
        title,
        description,
        owner : req.user.id
    })

    res.status(201).json({message : "created successfully!",
        
        Note : {
            id : note._id,
            title : note.title,
            description : note.description,
            owner : note.owner
        }

        }
    )
}


async function getAllNotes(req, res) {
    const notes = await noteModel.find({owner: req.user.id});

    res.status(200).json({
        message: "notes fetched successfully",
        notes :notes
    })
}

async function updateNote(req, res) {
    try {
        const { title, description } = req.body;
        const { id } = req.params;

        const note = await noteModel.findOneAndUpdate(
            {
                _id: id,
                owner: req.user.id
            },
            {
                title,
                description
            },
            {
                 returnDocument: 'after',   
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully!",
            note
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}
async function deleteNote(req, res) {
    try {
        const { id } = req.params;

        const note = await noteModel.findOneAndDelete({
            _id: id,
            owner: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}


const getNoteById = async (req, res) => {
    try {
        const note = await noteModel.findOne({
            _id : req.params.id,
            owner : req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: 'Note not found'
            });
        }

        res.status(200).json(note);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {createNote, getAllNotes, updateNote, deleteNote, getNoteById}