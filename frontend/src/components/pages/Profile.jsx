import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/context';



const Profile = () => {

    const navigate = useNavigate();
    const {userData, loading} = useAuth();

    if (loading) {
        return <p>Loading profile...</p>;
    }
    const user = userData.user;
    
    const dpName = user.username[0];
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
            <p className="dp h-30 w-30 bg-blue-500 rounded-full self-center flex items-center justify-center text-5xl font-semibold text-white">{dpName.toUpperCase()}</p>
            <div className='name w-full flex flex-col gap-3'>
                <p className='text-2xl font-semibold px-1'>Name</p>
                <p className='h-15 w-full text-[20px] text-gray-600 bg-gray-200 flex items-center p-3 rounded-2xl'>{user.username}</p>
            </div>
            <div className='email w-full flex flex-col gap-3'>
                <p className='text-2xl font-semibold px-1'>E mail</p>
                <p className='h-15 w-full text-[20px] text-gray-600 bg-gray-200 flex items-center p-3 rounded-2xl'>{user.email}</p>
            </div>

            
        </div>
            <button onClick={() => {
              navigate('/EditProfile')
            }
            } className='h-13 bg-black rounded-2xl text-2xl text-white p-2 w-40 self-center mt-auto hover:bg-gray-800 cursor-pointer active:scale-95'>Edit Profile</button>
      
    </div>
  )
}

export default Profile
