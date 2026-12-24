
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/context';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const curPage = location.pathname;

    const { userData, loading, logout } = useAuth();

    const user = userData?.user;
    const dpName = user?.username?.[0]?.toUpperCase() || 'U';

    const logoutHandler = async () => {
        try {
            await logout();
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="navbar h-25 mx-auto w-11/12 max-w-6xl bg-white flex items-center justify-between p-10 rounded-4xl">

            <div className='font-bold text-3xl'>NotesApp</div>

            {curPage === '/register' ? (
                <Link to="/"
                    className='h-15 w-40 text-2xl bg-blue-500 p-4 rounded-4xl flex items-center justify-center'>
                    Sign In
                </Link>

            ) : curPage === '/' ? (
                <Link to="/register"
                    className='h-15 w-40 text-2xl bg-blue-500 p-4 rounded-4xl flex items-center justify-center'>
                    Sign Up
                </Link>

            ) : user ? (
                <div className='flex items-center justify-center gap-4'>

                    <div onClick={() => navigate('/profile')}
                        className="profile h-15 w-15 rounded-full bg-blue-500 hover:bg-blue-600 cursor-pointer flex items-center justify-center text-white font-semibold text-3xl p-1">
                        {dpName}
                    </div>

                    <button onClick={logoutHandler}
                        className='h-15 w-40 text-2xl bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-4xl flex items-center justify-center'>
                        Logout
                    </button>

                </div>
            ) : null}

        </div>
    );
};

export default Navbar;
