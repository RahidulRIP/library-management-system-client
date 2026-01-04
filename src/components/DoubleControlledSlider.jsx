import { Controller, EffectCoverflow, EffectCube, Keyboard, Mousewheel, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import { useEffect, useState } from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';
import Rating from 'react-rating';



const DoubleControlledSlider = () => {

    const [allBooks, setAllBooks] = useState([])
    // console.log(allBooks);

    const axiosSecure = useAxiosSecure();
    useEffect(() => {
        axiosSecure.get('/allBooks')
            .then(res => {
                setAllBooks(res.data)
            })
    }, [])

    const [firstSwiper, setFirstSwiper] = useState(null);
    const [secondSwiper, setSecondSwiper] = useState(null);

    return (
        <div className='max-w-7xl mx-auto grid grid-cols-1  lg:grid-cols-3 p-3 lg:p-8 gap-y-5 lg:gap-12'>
            <div className='col-span-1 shadow-2xl rounded-l-4xl  py-8'>

                <>
                    <Swiper
                        onSwiper={setFirstSwiper}
                        controller={{ control: secondSwiper }}
                        effect={'cube'}
                        grabCursor={true}
                        loop={true}
                        cubeEffect={{
                            shadow: true,
                            slideShadows: true,
                            shadowOffset: 20,
                            shadowScale: 0.94,
                        }}
                        // pagination={true}
                        navigation={true}
                        keyboard={true}
                        modules={[Navigation,EffectCube, Pagination, Controller, Keyboard]}
                        className="mySwiper rounded-l-4xl"
                    >

                        {
                            allBooks.map((book, index) =>
                                <SwiperSlide key={index}>
                                    <img src={book.image} className='lg:pt-24 mx-auto' />
                                </SwiperSlide>
                            )
                        }
                    </Swiper>
                </>
            </div>
            <div className='col-span-2 shadow-2xl rounded-r-4xl'>

                <Swiper
                    onSwiper={setSecondSwiper}
                    controller={{ control: firstSwiper }}
                    effect={'coverflow'}
                    loop={true}
                    grabCursor={true}
                    cubeEffect={{
                        shadow: true,
                        slideShadows: true,
                        shadowOffset: 20,
                        shadowScale: 0.94,
                    }}

                    pagination={true}
                    modules={[EffectCoverflow, Pagination, Controller]}
                    className="mySwiper rounded-r-4xl"
                >

                    {
                        allBooks.map((book) =>
                            <SwiperSlide key={book._id} className=''>
                                <div className='bg-white space-y-4 p-4 md:p-10 '>
                                    <h2 className='text-4xl text-[#5b5b5b] font-thin pb-4'>Popular <span className='font-medium'>Books</span></h2>
                                    {/* divider start */}
                                    <div className='flex pb-4' >
                                        <div className=" flex items-center  relative">
                                            <div className="border-b w-64 border-[#2352c5]"></div>
                                            <div className="flex justify-center gap-4 absolute">
                                                <div className="w-4 h-4 bg-[#2352c5] flex text-center  rotate-45"> </div>
                                                <div className="w-4 h-4 bg-[#2352c5] flex text-center  rotate-45"> </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* divider end */}
                                    <div >
                                        <div className='flex items-center gap-3'>
                                            <div className="w-3 h-3 bg-[#fec929] flex text-center  rotate-45"></div>
                                            <h2 className="text-xl text-[#5b5b5b] font-medium">Title: </h2>
                                        </div>
                                        <h2 className="text-xl font-light">{book.title}</h2>
                                    </div>
                                    <div>
                                        <div className='flex items-center gap-3'>
                                            <div className="w-3 h-3 bg-[#fec929] flex text-center  rotate-45"></div>
                                            <h2 className="text-xl text-[#5b5b5b] font-medium">Author: </h2>
                                        </div>
                                        <h2 className="text-xl font-light">{book.author}</h2>
                                    </div>
                                    <div>
                                        <div className='flex items-center gap-3'>
                                            <div className="w-3 h-3 bg-[#fec929] flex text-center  rotate-45"></div>
                                            <h2 className="text-xl text-[#5b5b5b] font-medium">Description: </h2>
                                        </div>
                                        <h2 className="text-xl font-light">{book.description}</h2>
                                    </div>

                                    <div>
                                        <div className='flex items-center gap-3'>
                                            <div className="w-3 h-3 bg-[#fec929] flex text-center  rotate-45"></div>
                                            <h2 className="text-xl text-[#5b5b5b] font-medium">Rating: </h2>
                                        </div>

                                        <span className="text-base font-normal">
                                            <Rating
                                                initialRating={book.rating}
                                                emptySymbol={<span className="text-gray-400 text-xl">☆</span>}
                                                fullSymbol={<span className="text-yellow-500 text-xl">★</span>}
                                            />
                                        </span>
                                    </div>
                                </div>
                            </SwiperSlide>)
                    }


                </Swiper>

            </div>
        </div>
    );
};

export default DoubleControlledSlider;