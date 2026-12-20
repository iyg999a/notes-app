import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getNoteById, updateNote } from '../../services/noteService';


const EditNote = ({note}) => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {

        const fetchNote = async () => {
            try {
                const response = await getNoteById(id);
                console.log(response);
                

                setTitle(response.title);
                setDescription(response.description)
            } catch (e) {
                console.log('Error:', e);
                console.log('Status:', e.response?.status);
                console.log('Response:', e.response?.data);
                setError(e.response?.data?.message || 'Failed to fetch note')
            } finally {
                setLoading(false);
            }
        }

        fetchNote();

    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);

        setError('');

        try {
            await updateNote(id, { title, description });
            navigate(`/notes/${id}`);
        } catch (e) {
            setError(e.response?.data?.message || 'Failed to update note');
        } finally {
            setSaving(false);
        }
    }

    if (loading) return <p>Loading note...</p>;

    return (
        <form
            onSubmit={handleSubmit}
            className='flex flex-col gap-5 items-center w-400 min-h-150 p-10 bg-white rounded-4xl text-3xl'
        >
            <div className='bg-gray-200 rounded-2xl w-full h-full'>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className='h-25 w-full bg-gray-200 p-5 font-bold text-3xl rounded-2xl'
                />
                <div className='bg-gray-400 h-full'></div>
                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className='h-20 w-full bg-gray-200 p-5 rounded-2xl'
                />

                {error && <p className="text-red-500">{error}</p>}

            </div>
            <button
                type="submit" disabled={saving}
                className='bg-black mt-auto text-white w-fit px-5 py-3 rounded-2xl cursor-pointer active:scale-95'
            >
                {loading ? 'Creating...' : 'Save Note'}
            </button>
        </form>
    )
}

export default EditNote
