import { GiWorld } from "react-icons/gi";
import { HiMusicNote } from "react-icons/hi";
import { LuBookOpenText } from "react-icons/lu";
import { RiBookletFill } from "react-icons/ri";
import { Link } from "react-router-dom";

const Categories = ({ category }) => {


    // this is for changing the category name formation 
    const encodedCategory = encodeURIComponent(category);


    let iconBgClass = 'bg-[#2352c5]'
    let hoverBorderColor = 'border-[#2352c5]'
    let hoverButtonBg = 'bg-[#2352c5]'
    let icon = <HiMusicNote className="-rotate-45 size-6 text-white" />
    if (category === 'Art and Music') {

        iconBgClass = "bg-[#2352c5]";
        hoverBorderColor = 'hover:border-[#2352c5]'
        hoverButtonBg = 'hover:bg-[#2352c5]'
        icon = <HiMusicNote className="-rotate-45 size-6 text-white" />
    }

    if (category === 'Biographies & Memoirs') {

        iconBgClass = "bg-[#d9346a]";
        hoverBorderColor = 'hover:border-[#d9346a]'
        hoverButtonBg = 'hover:bg-[#d9346a]'
        icon = <RiBookletFill className="-rotate-45 size-6 text-white" />
    }
    if (category === 'Business') {

        iconBgClass = "bg-[#fec826]";
        hoverBorderColor = 'hover:border-[#fec826]'
        hoverButtonBg = 'hover:bg-[#fec826]'
        icon = <LuBookOpenText className="-rotate-45 size-6 text-white" />
    }
    if (category === 'Computers & Technology') {

        iconBgClass = "bg-[#4bbd49]";
        hoverBorderColor = 'hover:border-[#4bbd49]'
        hoverButtonBg = 'hover:bg-[#4bbd49]'
        icon = <GiWorld className="-rotate-45 size-6 text-white" />
    }



    return (
        <div>
            <div>
                <div className={`flex flex-col items-center mt-6 md:mt-28 max-w-fit mx-auto px-9 md:px-4 py-10 border-3 border-[#c9c9c9] rounded-sm transition-transform duration-600 ease-in-out hover:-translate-y-3 ${hoverBorderColor} hover:border-t-transparent`}>
                    <div className={`w-20 h-20 ${iconBgClass} rotate-45 flex items-center justify-center rounded-md shadow-lg`}>{icon}</div>
                    <div className="flex  items-center justify-center mt-10 pb-8">
                        <div className="border-b border-[#c9c9c9] w-24"></div>
                        <div className="w-3.5 h-3.5 rotate-45 bg-[#c9c9c9]"></div>
                        <div className="border-b border-[#c9c9c9] w-24"></div>
                    </div>
                    <Link to={`/displayCategoriesBooks/${encodedCategory}`}><button className={`text-gray-600 ${hoverButtonBg} px-4 w-fit py-2 hover:text-white border border-[#c9c9c9]`}>{category}</button></Link>
                </div>
            </div>
        </div>
    );
};

export default Categories;