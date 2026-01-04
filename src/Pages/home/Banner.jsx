// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import slide_1 from '../../assets/sliderImg_1.jpeg'
import slide_2 from '../../assets/sliderImg_2.jpeg'
import slide_3 from '../../assets/sliderImg_3.jpeg'
import slide_4 from '../../assets/sliderImg_4.jpeg'

// import '../../app.css'

// import required modules
import { Autoplay, Pagination, Navigation, Keyboard } from 'swiper/modules';
import Slide from './Slide';


const Banner = () => {
    return (
        <div>

            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                keyboard={true}
                loop={true}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                modules={[Autoplay, Pagination, Navigation, Keyboard]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <Slide
                        image={slide_1}
                        headerText={'Empower Your Mind, One Book at a Time'}
                        paragraphText={'Every great journey begins with a page. Our library system connects you to endless knowledge — because learning should never wait.'}
                    />

                </SwiperSlide>
                <SwiperSlide>
                    <Slide
                        image={slide_2}
                        headerText={'Open Books, Open Minds'}
                        paragraphText={'Books have the power to change lives. We make accessing them easier, so you can dream bigger, learn deeper, and grow every day.'}
                    />
                </SwiperSlide>
                <SwiperSlide>
                    <Slide
                        image={slide_3}
                        headerText={'Fuel Your Passion for Learning'}
                        paragraphText={'A well-managed library is the first step toward a brighter future. Explore, borrow, and unlock your full potential today.'}
                    />
                </SwiperSlide>
                <SwiperSlide>
                    <Slide
                        image={slide_4}
                        headerText={'Knowledge Is Power — Take Control'}
                        paragraphText={'Your path to success starts with the right tools. Our system helps you stay organized, inspired, and always ready to learn more.'}
                    />
                </SwiperSlide>


            </Swiper>

        </div>
    );
};

export default Banner;