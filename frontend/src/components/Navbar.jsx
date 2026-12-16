import React from 'react'
import { Link, useLocation } from 'react-router-dom'



const Navbar = () => {
	const location = useLocation();

	const curPage = location.pathname;


	return (
		<div className="navbar h-25 mx-auto  w-11/12 max-w-6xl bg-white flex items-center justify-between  p-10  rounded-4xl " >
			<div className='font-bold text-3xl'>NotesApp</div>

			{curPage === '/register' ?
				(
					<Link to = "/" 
						className='h-15 w-40 text-2xl bg-blue-500 p-4 rounded-4xl flex items-center justify-center'
					>
						Sign In
					</Link>
				): curPage === '/' ?
				(
					<Link to = "/register" 
						className='h-15 w-40 text-2xl bg-blue-500 p-4 rounded-4xl flex items-center justify-center'
					>
						Sign Up
					</Link>
				):
				(
					<Link to = "/register" 
						className='h-15 w-40 text-2xl bg-blue-500 p-4 rounded-4xl flex items-center justify-center'
					>
						Logout
					</Link>
				)
       		}

			{/* <div><button className='h-15 w-40 text-2xl bg-blue-500 p-4 rounded-4xl flex items-center justify-center'>signUp</button></div> */}
		</div>
	)
}

export default Navbar
