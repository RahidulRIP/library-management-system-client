import { SlSocialFacebook, SlSocialLinkedin } from 'react-icons/sl';
import logo from '../../assets/navLogo.png'
import { SiGithub } from 'react-icons/si';
import { LuTwitter } from 'react-icons/lu';
import { IoCallOutline, IoLocationOutline } from 'react-icons/io5';
import { AiTwotoneMail } from 'react-icons/ai';
import { TbWorldWww } from 'react-icons/tb';
import { Link } from 'react-router-dom';
const Footer = () => {
    return (
        <div className="w-full bg-[#242424]">
            <div className="max-w-6xl mx-auto">
                <footer className="footer sm:footer-horizontal  text-white p-10">
                    <aside>
                        <img className='w-48 border h-16 object-cover' src={logo} alt="" />
                        <p className='w-3xs text-justify'>
                            © 2025 LibSysPro | All rights reserved. This system is designed to simplify book management, streamline borrowing processes, and provide users with easy access to a vast collection of resources.
                        </p>
                        <div className='flex items-center gap-3 text-xl'>
                            <SlSocialFacebook />
                            <LuTwitter />
                            <SiGithub />
                            <SlSocialLinkedin />
                        </div>

                    </aside>

                    <nav>
                        <h6 className="footer-title">Contact Us</h6>
                        <p className='w-52 flex gap-1'><span><IoLocationOutline size={25} /></span>3050 Universal Blvd #190 Fort Lauderdale, FL, 33331, Sydney New York City</p>
                        <p className='flex items-center gap-2'> <span><AiTwotoneMail size={22} /></span>rahidulislampritom@gmail.com</p>
                        <p className='flex items-center gap-2'> <IoCallOutline size={22} />01777020220</p>
                        <p className='flex items-center gap-2'><TbWorldWww size={22} />www.libsyspro@gmail.com</p>
                    </nav>

                    <nav>
                        <h6 className="footer-title">Useful Link</h6>
                        <Link className="link link-hover flex items-center gap-2 group hover:text-amber-400 transition-all duration-700 ease-in-out hover:translate-x-1.5">
                            <span className='w-3 h-3 bg-white transition-all duration-700 ease-in-out group-hover:bg-amber-400 group-hover:rotate-45'></span>
                            Home
                        </Link>
                        <Link className="link link-hover flex items-center gap-2 group hover:text-amber-400 transition-all duration-700 ease-in-out hover:translate-x-1.5">
                            <span className='w-3 h-3 bg-white transition-all duration-700 ease-in-out group-hover:bg-amber-400 group-hover:rotate-45'></span>
                            All Books
                        </Link>
                        <Link className="link link-hover flex items-center gap-2 group hover:text-amber-400 transition-all duration-700 ease-in-out hover:translate-x-1.5">
                            <span className='w-3 h-3 bg-white transition-all duration-700 ease-in-out group-hover:bg-amber-400 group-hover:rotate-45'></span>
                            Add Books
                        </Link>
                        <Link className="link link-hover flex items-center gap-2 group hover:text-amber-400 transition-all duration-700 ease-in-out hover:translate-x-1.5">
                            <span className='w-3 h-3 bg-white transition-all duration-700 ease-in-out group-hover:bg-amber-400 group-hover:rotate-45'></span>
                            Borrowed Books
                        </Link>
                    </nav>
                </footer>
            </div>
        </div>
    );
};

export default Footer;