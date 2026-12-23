import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/context';
import { useState, useEffect } from 'react';
import { editProfile } from '../../services/authService';

const EditProfile = () => {

    const navigate = useNavigate();
    const { userData, loading: authLoading, setUserData } = useAuth();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [save, setSave] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (userData) {
            setUsername(userData.user.username);
            setEmail(userData.user.email);
        }
    }, [userData]);

    const handleSave = async (e) => {
        e.preventDefault();

        setSave(true);
        setError('');

        try {
            const response = await editProfile({ username, email });

            setUserData({
                user: response.user
            });

            navigate('/profile');

        } catch (error) {
            console.log(error);
            setError(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setSave(false);
        }
    };



    return (
        <div className='h-180 relative bg-white w-150 rounded-4xl p-10 flex flex-col items-center gap-10'>

            <div className='flex items-start justify-between'>
                <ArrowLeft onClick={() => {
                    navigate('/dashboard');
                }
                } className='absolute left-10 bg-gray-200 p-2 rounded-full cursor-pointer active:scale-95' size={52} strokeWidth={1.5} />
                <h1 className='text-5xl font-semibold'>Profile</h1>
            </div>


            <div className="details w-full flex flex-col gap-5 self-center mt-auto">
                <div className='name w-full flex flex-col gap-3'>
                    <p className='text-2xl font-semibold px-1'>Name</p>
                    <input
                        type="text"
                        placeholder="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className='h-15 w-full text-[20px] text-gray-600 bg-gray-200 flex items-center p-3 rounded-2xl'
                    />
                </div>
                <div className='email w-full flex flex-col gap-3'>
                    <p className='text-2xl font-semibold px-1'>E mail</p>
                    <input
                        type="email"
                        placeholder="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className='h-15 w-full text-[20px] text-gray-600 bg-gray-200 flex items-center p-3 rounded-2xl'
                    />
                </div>


            </div>
            <button onClick={(e) => {
                handleSave(e)
            }
            }

                className='h-13 bg-black rounded-2xl text-2xl text-white p-2 w-40 self-center mt-auto hover:bg-gray-800 cursor-pointer active:scale-95'>Save Profile</button>

        </div>
    )
}

export default EditProfile;
