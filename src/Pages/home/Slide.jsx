const Slide = ({ image, headerText, paragraphText }) => {
    return (
        <div>
            <div
                className="w-full bg-center bg-cover h-[16rem] md:h-[24rem] lg:h-[44rem] flex flex-col items-center justify-center text-center gap-2 md:gap-3"
                style={{
                    backgroundImage: `url(${image})`
                }}>
                <h2 className="text-xl md:text-4xl text-white font-medium shadow-2xl">{headerText}</h2>
                <p className="md:text-2xl text-white  md:w-6xl">{paragraphText}</p>
            </div>
        </div>
    );
};

export default Slide;