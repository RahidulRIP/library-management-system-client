import { NavLink, useLocation } from "react-router-dom";
import navLogo from '../../assets/navLogo.png'
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import SweetAlert from "../../components/SweetAlert";
import { CgProfile } from "react-icons/cg";


const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mouse, setMouse] = useState(false);
    const { user, authLogout } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, [])
    const links = <>


        <li className="text-lg relative">
            <NavLink to={'/'} className={({ isActive }) => isActive ? 'text-[#fcc727] flex flex-row' : ''}>
                {
                    ({ isActive }) => (
                        <div className="flex flex-col items-center">
                            <h2>Home</h2>
                            {
                                isActive && (
                                    <span className="w-2 h-2 bg-amber-300 rotate-45 absolute top-2.5 md:top-8 left-14 md:left-8 "></span>
                                )
                            }
                        </div>
                    )
                }

            </NavLink>
        </li>
        <li className="text-lg  relative">
            <NavLink to={'/allBooks'} className={({ isActive }) => isActive ? 'text-[#fcc727] flex flex-row' : ''}>
                {
                    ({ isActive }) => (
                        <div className="flex flex-col items-center">
                            <h2>All Books</h2>
                            {
                                isActive && (
                                    <span className="w-2 h-2 bg-amber-300 rotate-45 absolute top-2.5 md:top-8 left-18 md:left-11.5 "></span>
                                )
                            }
                        </div>
                    )
                }

            </NavLink>
        </li>


        <li className="text-lg relative">
            <NavLink to={'/addBook'} className={({ isActive }) => isActive ? 'text-[#fcc727]' : ''}>
                {
                    ({ isActive }) => (
                        <div className="flex flex-col items-center">
                            <h2>Add Book</h2>
                            {
                                isActive && (
                                    <span className="w-2 h-2 bg-amber-300 rotate-45 top-2.5 absolute md:top-8 left-18 md:left-11"></span>
                                )
                            }

                        </div>
                    )
                }


            </NavLink>
        </li>

        <li className="text-lg relative">
            <NavLink to={'/borrowedBooks'} className={({ isActive }) => isActive ? 'text-[#fcc727]' : ''}>

                {
                    ({ isActive }) => {
                        return <div className="flex flex-col items-center">
                            <h2>Borrowed Books</h2>
                            {
                                isActive && (
                                    <span className="w-2 h-2 bg-amber-300 rotate-45 absolute top-2.5 md:top-8 left-26 md:left-11"></span>
                                )
                            }

                        </div>
                    }
                }


            </NavLink>
        </li>
    </>

    const handleLogout = () => {
        authLogout()
            .then(() => {
                SweetAlert('Successful!', 'You have successfully logout', 'success')
            })
            .catch((err) => {
                SweetAlert('Logout failed.Please try again.', err.message, 'error')
            })
    }

    const logResButton = <>
        <NavLink to={'/register'} className={({ isActive }) => isActive ? 'btn btn-ghost bg-blue-400 text-white' : 'btn'}>Register</NavLink>
        <NavLink to={'/signin'} className={({ isActive }) => isActive ? 'btn btn-ghost bg-blue-400 text-white' : 'btn '}>Sign in</NavLink>
    </>

    const logOutButton = <>
        <NavLink onClick={handleLogout} to={'/signin'} className={({ isActive }) => isActive ? 'btn btn-ghost bg-blue-400 text-white' : 'btn '}>Logout</NavLink>
    </>

    // this is for close navbar after toggle component in phone
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <div className=''>
            <div className="bg-[#262626]">
                <div className="flex justify-between items-center p-2.5">
                    <h2 className="text-white btn btn-ghost text-xl">LibSysPro</h2>


                    <div className="flex items-center gap-6">
                        {
                            user?.email
                                ? <div className="flex items-center gap-6">
                                    {logOutButton}

                                </div>
                                : <div className="flex items-center gap-6">
                                    {logResButton}
                                </div>
                        }
                    </div>

                </div>
            </div>

            {/* <div className="bg-[#262626]">
                <div className={`flex justify-between items-center p-2.5 left-0 right-0 top-0 z-50 ${scrolled ? ' bg-black shadow-md fixed' : ''}`}>
                    <h2 className="text-white btn btn-ghost text-xl">LibSysPro</h2>
                    <div className="flex items-center gap-6">
                        {logResButton}
                    </div>
                </div>
            </div> */}
            {/* main nav start */}
            <div className='max-w-6xl mx-auto' >
                <div className={`navbar top-0 right-0  z-50 justify-between ${scrolled ? 'backdrop-blur-lg backdrop-contrast-75 shadow-md fixed' : ''}`}>
                    <div className="navbar-center">
                        <div className={`${isOpen ? "dropdown" : ""}`}>
                            <div onClick={() => setIsOpen(!isOpen)} tabIndex={0} role="button" className="btn btn-ghost md:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            {
                                isOpen && (
                                    <ul
                                        tabIndex={0}
                                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-32 p-2 shadow">
                                        {links}
                                    </ul>
                                )
                            }
                        </div>
                        <img className="w-36 border-2 h-10 object-cover bg-white " src={navLogo} alt="" />

                    </div>

                    <div className="navbar-center hidden md:flex">
                        <ul className="menu menu-horizontal px-1 gap-2 md:gap-0 mr-2">
                            {links}
                        </ul>
                    </div>

                    {/* for image dropdown  start*/}
                    <div>
                        {
                            user
                                ? <div onMouseEnter={() => setMouse(true)} onMouseLeave={() => setMouse(false)} className=''>
                                    {
                                        user?.photoURL
                                            ?
                                            <div className="flex flex-row justify-center relative">
                                                <h2><img src={user?.photoURL} alt="Profile" className="w-14 h-14 rounded-full bg-gray-200 p-1 object-cover" /></h2>

                                                {
                                                    mouse
                                                        ? <div className="absolute z-10 w-fit top-14 -right-2 p-2 space-y-1 shadow-2xl bg-base-100 rounded-lg border border-gray-400">
                                                            <h2 className="flex items-center gap-1"><span className="text-lg font-medium">Name: </span>{user.displayName}</h2>
                                                            <h2 className="flex items-center gap-1"><span className="text-lg font-medium"> Email: </span> {user.email}</h2>
                                                        </div>
                                                        : ''
                                                }
                                            </div>
                                            :
                                            <div className="flex flex-row justify-center relative">
                                                <CgProfile className="w-14 h-14 rounded-full bg-base-100 p-2" />
                                                {mouse
                                                    ? <div className="absolute z-10 w-fit top-14 -right-2 p-2 space-y-1 shadow-2xl bg-base-100 rounded-lg">
                                                        <h2 className="flex items-center gap-1"><span className="text-lg font-medium">Name: </span>{user.displayName}</h2>
                                                        <h2 className="flex items-center gap-1"><span className="text-lg font-medium"> Email: </span> {user.email}</h2>
                                                    </div>
                                                    : ''
                                                }
                                            </div>

                                    }
                                </div>
                                : ''
                        }

                    </div>

                </div>
            </div>
        </div>
    );
};

export default Navbar;