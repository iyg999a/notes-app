import { ArrowLeft, SquarePen, Trash } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { deleteNote, getNoteById } from '../services/noteService'


const NoteDetail = ({ onDelete }) => {

    const { id } = useParams();
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const deleteHandler = async () => {
        try {
            await deleteNote(note._id);
        } catch (error) {
            console.log(error);
        }

        navigate('/dashboard');
    }

    useEffect(() => {

        const fetchNote = async () => {
            try {
                const data = await getNoteById(id);
                setNote(data);
            } catch (e) {
                setError("Failed to fetch data");
            }
            finally {
                setLoading(false)
            }
        }

        fetchNote();


    }, [id])

    if (loading) {
        return (
            <div className='note-detail min-h-180 w-8/10 bg-white rounded-4xl p-10 flex flex-col gap-7'>
                <div className='flex items-center justify-between' >
                    <ArrowLeft className='back bg-gray-200 w-fit p-3 rounded-full active:scale-95 active:bg-gray-300 cursor-pointer' size={52} strokeWidth={1.5} />
                    <Trash className='opacity-80 back bg-gray-200 w-fit p-3 rounded-full active:scale-95 active:bg-gray-300 cursor-not-allowed' color='red' size={52} strokeWidth={1.5} />
                </div>
                <div className="desc text-2xl flex items-center m-auto self-center h-fit w-fit p-4 bg-gray-200 rounded-2xl">loading..</div>
            </div>
        )
    }
    if(error){
        return (
            <div className='note-detail min-h-180 w-8/10 bg-white rounded-4xl p-10 flex flex-col gap-7'>
                <div className='flex items-center justify-between' >
                    <ArrowLeft className='back bg-gray-200 w-fit p-3 rounded-full active:scale-95 active:bg-gray-300 cursor-pointer' size={52} strokeWidth={1.5} />
                    <Trash onClick={deleteHandler} className='opacity-50 back bg-gray-200 w-fit p-3 rounded-full cursor-not-allowed' color='red' size={52} strokeWidth={1.5} />
                </div>
                <div className="desc text-2xl text-red-600 flex items-center m-auto self-center h-fit w-fit p-4 bg-gray-200 rounded-2xl">{error}</div>
            </div>
        )
    }

    return (
        <div className='note-detail min-h-180 w-8/10 bg-white rounded-4xl p-10 flex flex-col gap-7'>
            <div className='flex items-center justify-between' >
                <ArrowLeft onClick={() => {
                  navigate('/dashboard');
                }
                } className='back bg-gray-200 w-fit p-3 rounded-full active:scale-95 active:bg-gray-300 cursor-pointer' size={52} strokeWidth={1.5} />
                <div className='flex gap-3'>
                    <SquarePen
                    className=' bg-gray-200 w-fit p-3 rounded-full active:scale-95 active:bg-gray-300 cursor-pointer'
                    size={52}
                    strokeWidth={1.5}
                    onClick={
                         () => {
                            navigate(`/update-note/${note._id}`)
                        }
                    }
                />

                    <Trash  
                        className='back bg-gray-200 w-fit p-3 rounded-full active:scale-95 active:bg-gray-300 cursor-pointer'
                        color='red' size={52} 
                        strokeWidth={1.5} 
                        onClick={
                         (e) => {
                            deleteHandler()
                        }
                    }
                    />
                </div>
            </div>
            <div className='text-6xl font-semibold'>
                {note.title}
            </div>
            <div className="desc text-2xl whitespace-pre-wrap wrap-break-word">{note.description}</div>
        </div>
    )
}

export default NoteDetail
