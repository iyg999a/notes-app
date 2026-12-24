
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import { useAuth } from '../../context/context';
import google from '../../assets/google.svg'
import { googleLogin } from '../../services/authService';


const Login = () => {

    const token = localStorage.getItem('token');

    const {userData, loading, fetchUser } = useAuth();
    const [searchParams] = useSearchParams();
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [load, setload] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    useEffect(() => {
        if (searchParams.get('error') === 'google') {
            setError('Google sign-in failed. If you already registered with email, please sign in with your password.');
        }
    }, [searchParams]);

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
            const result = await loginUser({
                email,
                password
            });

            console.log(result.message);

            await fetchUser();
            navigate('/dashboard', { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message || 'Login failed. Please try again.'
            );

        } finally {
            setload(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-10 bg-white w-full max-w-md px-10 py-15 rounded-4xl">

            <h3 className="text-3xl font-bold">
                Sign in to continue
            </h3>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col items-center gap-5 w-full"
            >

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-15 w-full bg-gray-200 px-5 py-4 rounded-2xl"
                    placeholder="Email"
                    required
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-15 w-full bg-gray-200 px-5 py-4 rounded-2xl"
                    placeholder="Password"
                    required
                />

                {error && (
                    <p className="text-red-500 text-sm">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={load}
                    className="flex w-full items-center justify-center active:scale-95 cursor-pointer h-15 bg-black px-5 py-7 text-white rounded-2xl disabled:opacity-50"
                >
                    {load ? 'Signing in...' : 'Sign In'}
                </button>
                <button
                    type="button"
                    onClick={googleLogin}
                    className="flex gap-5 w-full items-center justify-center active:scale-95 cursor-pointer h-15 px-5 py-7 border-2 border-black-200 rounded-2xl disabled:opacity-50"
                >
                    <img className='h-6' src={google} alt="yuwe" />
                    Continue With Google
                </button>

                <div className="flex items-center gap-2 text-gray-500">
                    <p>Don't have an account?</p>

                    <Link
                        to="/register"
                        className="font-semibold text-black"
                    >
                        Sign Up
                    </Link>
                </div>

            </form>
        </div>
    );
};

export default Login;
