import { useState } from 'react';
import { createNote } from '../../services/noteService';
import { useNavigate } from 'react-router-dom';

const CreateNote = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            await createNote({
                title,
                description
            });

            navigate('/dashboard');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to create note.'
            );
        } finally {
            setLoading(false);
        }
    };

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
            <div className='bg-gray-400 h-0.5'></div>
            <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className='min-h-100 w-full bg-gray-200 p-5 rounded-2xl'
                />

            {error && <p className="text-red-500">{error}</p>}

                </div>
            <button 
                type="submit" disabled={loading}
                className='bg-black mt-auto text-white w-fit px-5 py-3 rounded-2xl cursor-pointer active:scale-95'
            >
                {loading ? 'Creating...' : 'Save Note'}
            </button>
        </form>
    );
};

export default CreateNote;