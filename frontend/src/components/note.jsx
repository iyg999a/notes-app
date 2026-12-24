
import React from 'react'
import { Trash, Pen } from 'lucide-react'
import { deleteNote } from '../services/noteService'
import { useNavigate } from 'react-router-dom'


const Note = ({ note, onDelete }) => {
    const navigate = useNavigate();

    const deleteHandler = async () => {
        try {
            await deleteNote(note._id);
            onDelete(note._id);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className='flex flex-col gap-4 bg-white h-110 w-100 rounded-4xl p-7'>

            <div className="controls flex justify-between">

                <Trash
                    onClick={deleteHandler}
                    className='bg-gray-300 p-2 rounded-2xl cursor-pointer'
                    size={60}
                    color='#ee3333'
                    strokeWidth={1.5}
                />

                <Pen
                    className='bg-gray-300 p-2 rounded-2xl cursor-pointer'
                    size={60}
                    strokeWidth={1.5}
                    onClick={
                         () => {
                            navigate(`/update-note/${note._id}`)
                        }
                    }
                />

            </div>

            <div className="title text-4xl font-semibold">
                <h2>{note.title}</h2>
            </div>

            <div className="text-2xl desc text-gray-400 max-h-30 overflow-hidden whitespace-pre-wrap wrap-break-word">
                {note.description}
            </div>

            <button 
                className='bg-gray-300 h-18 rounded-3xl text-2xl flex items-center  justify-center active:scale-95 active:bg-gray-400 cursor-pointer mt-auto'

                onClick={ () => {
                    navigate(`/notes/${note._id}`)
                }
                
                }
            >
                View more
            </button>

        </div>
    )
}

export default Note
