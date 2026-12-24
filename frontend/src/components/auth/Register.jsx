import React, { useEffect, useState } from 'react'
import { registerUser } from '../../services/authService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/context';
import google from '../../assets/google.svg'
import { googleLogin } from '../../services/authService';



const Register = () => {
    const token = localStorage.getItem('token');

    const { userData, loading, fetchUser } = useAuth();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [load, setload] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && userData) {
            navigate('/dashboard', { replace: true });
        }
    }, [userData, loading, navigate]);



    const handleSubmit = async (e) => {
        e.preventDefault();

        setload(true);
        setError('');

        try {
            const result = await registerUser({
                username,
                email,
                password
            });
            console.log('Register attempted with:', result.message);

            await fetchUser();
            navigate('/dashboard', { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message || 'Registration failed. Please try again.'
            );
        }
        finally {
            setload(false);
        }



    };

    return (
        <div className='flex flex-col items-center gap-10 bg-white w-full max-w-md px-10 py-15 rounded-4xl'>
            <h3 className='text-3xl font-bold'>Sign up to continue</h3>
            <form onSubmit={(e) => {
                handleSubmit(e)
            }}
                className='flex flex-col items-center gap-5 w-full'
            >
                {/* <input className='h-10 bg-gray-200 px-5 py-7 rounded-2xl' type="text" placeholder='Username' /> */}
                <input
                    type="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className='h-15 w-full bg-gray-200 px-5 py-4 rounded-2xl'
                    placeholder='Username'
                />

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className='h-15 w-full bg-gray-200 px-5 py-4 rounded-2xl'
                    placeholder='email'
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className='h-15 w-full bg-gray-200 px-5 py-4 rounded-2xl'
                    placeholder='password'
                />
                {
                    error && (
                        <p className="text-red-500 text-sm">
                            {error}
                        </p>
                    )
                }

                <button disabled={load} type='submit' className='flex w-full items-center justify-center active:scale-95 cursor-pointer h-15 bg-black px-5 py-7 text-white rounded-2xl '>{load ? 'Signing in' : 'Sign In'}</button>
                <button
                    type="button"
                    onClick={googleLogin}
                    className="flex gap-5 w-full items-center justify-center active:scale-95 cursor-pointer h-15 px-5 py-7 border-2 border-black-200 rounded-2xl disabled:opacity-50"
                >
                    <img className='h-6' src={google} alt="yuwe" />
                    Continue With Google
                </button>
                <div className='flex gap-2'>
                    <p className=' w-full text-gray-500'>
                        Already have an account?  
                    </p>
                    <button type="button" 

                        className='font-semibold cursor-pointer'
                        
                        onClick={ () => {
                            navigate('/')
                        }}>
                            
                        signIn
                    
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Register
