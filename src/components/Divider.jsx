const Divider = () => {
    return (
        <div className=" flex items-center justify-center relative">
            <div className="border-b w-96 border-[#2352c5]"></div>
            <div className="flex justify-center gap-4 absolute">
                <div className="w-4 h-4 bg-[#2352c5] flex text-center  rotate-45"> </div>
                <div className="w-4 h-4 bg-[#2352c5] flex text-center  rotate-45"> </div>
            </div>
        </div>
    );
};

export default Divider;