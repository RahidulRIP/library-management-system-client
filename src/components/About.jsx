import { LuIdCard } from "react-icons/lu";
import Divider from "./Divider";
import aboutImg from '../assets/about.jpeg';
import about_1 from '../assets/about_1.jpeg';
import about_2 from '../assets/about_2.jpeg';
import about_3 from '../assets/about_3.jpeg';
import about_4 from '../assets/about_4.jpeg';
import { FaArrowRightLong, FaBook, FaMedal } from "react-icons/fa6";
import { FcReading } from "react-icons/fc";
import { useState } from "react";

const image = [aboutImg, about_1, about_2, about_3, about_4];

const About = () => {

    const [index, setIndex] = useState(0)

    const handleImageChange = () => {
        if (index === image.length - 1) {
            setIndex(0);
        } else {
            setIndex(index + 1);
        }  
    }
    return (
        <div className="bg-[#f5f5f5] pb-18 md:pb-36 p-5">
            <div className="text-center py-16 md:py-28  ">
                <h2 className="text-4xl text-gray-400 font-light mb-8 md:mb-16">
                    About <span className="font-bold text-gray-500">Us</span>
                </h2>
                <Divider></Divider>
                <p className="md:w-2xl mx-auto mt-8 md:mt-12 text-[#666666] ">Our mission is to empower libraries with a modern and efficient system that simplifies record-keeping and enhances accessibility. We aim to bridge the gap between traditional library services and today’s digital needs.</p>
            </div>
            <div className="max-w-7xl mx-auto">
                <div className="md:flex items-center gap-24">
                    <div>
                        <div>
                            <div className="flex gap-3 space-y-5">
                                <div className="w-4 h-4 bg-[#fec826] flex text-center  rotate-45"> </div>
                                <div className="w-4 h-4 bg-[#fec826] flex text-center  rotate-45"> </div>
                                <div className="w-4 h-4 bg-[#fec826] flex text-center  rotate-45"> </div>
                            </div>
                            <p className="leading-relaxed text-justify">Built with cutting-edge technology, our Library Management System ensures smooth and efficient management of library resources. Whether you're issuing a book, maintaining records, or accessing your borrowing history, our platform is structured to deliver speed, accuracy, and ease of use.</p>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 md:mt-16">

                            <div className="space-y-2">
                                <div className="flex items-center gap-3.5">
                                    <div><LuIdCard size={34} className="text-[#2352c5]" /></div>
                                    <div className="border-b border-[#2352c5] w-40"></div>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-medium text-[#5c5c5c]">Member Card</h2>
                                    <p className="text-[#5c5c5c]">The Library Member Card gives you access to borrow books, use digital resources, and manage your library account. It’s your official ID for all library services.</p>
                                </div>
                            </div>


                            <div className="space-y-2">
                                <div className="flex items-center gap-3.5">
                                    <div><FaMedal size={34} className="text-[#2352c5]" /></div>
                                    <div className="border-b border-[#2352c5] w-40"></div>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-medium text-[#5c5c5c]">High Quality Books</h2>
                                    <p className="text-[#5c5c5c]">We provide a curated collection of high-quality books across various genres and subjects, ensuring every reader gets access to well-reviewed, reliable, and enriching content.</p>
                                </div>
                            </div>


                            <div className="space-y-2">
                                <div className="flex items-center gap-3.5">
                                    <div><FcReading size={34} className="text-[#2352c5]" /></div>
                                    <div className="border-b border-[#2352c5] w-40"></div>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-medium text-[#5c5c5c]">Free All Books</h2>
                                    <p className="text-[#5c5c5c]">Enjoy unlimited access to all books in our library — completely free. Explore, read, and learn without any cost or restrictions.</p>
                                </div>
                            </div>


                            <div className="space-y-2">
                                <div className="flex items-center gap-3.5">
                                    <div><FaBook size={34} className="text-[#2352c5]" /></div>
                                    <div className="border-b border-[#2352c5] w-40"></div>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-medium text-[#5c5c5c]">Up To Date Books</h2>
                                    <p className="text-[#5c5c5c]">Our library is regularly updated with the latest editions and new releases, ensuring you always have access to the most current and relevant books.</p>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="flex flex-col items-center relative pt-4">
                        <img className="rounded-xl" src={image[index]} alt="" />
                        <div className="w-10 h-10 border-[3px] bg-white border-[#2352c5] rotate-45 absolute -bottom-5 flex items-center justify-center"><FaArrowRightLong size={20} onClick={handleImageChange} className="-rotate-44 text-[#2352c5]" /></div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default About;