import React, { useState } from 'react'
import { registerUser } from '../../services/authService';
import { useNavigate } from 'react-router-dom';



const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            const result = await registerUser({
            username,
            email,
            password});
            console.log('Register attempted with:', result.message);

            navigate('/dashboard');

        } catch (error) {
            setError(
                err.response?.data?.message || 'Login failed. Please try again.'
            );
        }
        finally{
            setLoading(false);
        }
        
        

    };

    return (
        <div className='flex flex-col items-center gap-10 bg-white w-full max-w-md px-10 py-15 rounded-4xl'>
            <h3 className='text-3xl font-bold'>Sign up to continue</h3>
        <form onSubmit={(e)=>{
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

            <button disabled={loading} type='submit' className='flex w-full items-center justify-center active:scale-95 cursor-pointer h-15 bg-black px-5 py-7 text-white rounded-2xl '>{loading ? 'Signing in' : 'Sign In'}</button>

            <div className='flex'><p className=' w-full text-gray-500'>Already have an account?</p><button type="button" className='font-semibold'>signIn</button></div>
        </form>
        </div>
    )
}

export default Register
