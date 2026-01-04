import About from "../../components/About";
import DoubleControlledSlider from "../../components/doubleControlledSlider";
import OurCategory from "../../components/OurCategory";
import Banner from "./Banner";

const Home = () => {
    return (
        <div className="">
            <Banner></Banner>
            <About></About>
            <OurCategory></OurCategory>
            <DoubleControlledSlider></DoubleControlledSlider>
        </div>
    );
};

export default Home;