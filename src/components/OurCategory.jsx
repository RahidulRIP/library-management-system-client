import Divider from "./Divider";
import { useEffect, useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";
import Categories from "./Categories";

const OurCategory = () => {


    const [categories, setCategories] = useState(null);

    const axiosSecure = useAxiosSecure();
    useEffect(() => {
        axiosSecure.get(`/categories`)
            .then(res => {
                setCategories(res.data)
            })
    }, [axiosSecure, setCategories])

    return (
        <div className="py-12 md:py-26">
            <div>
                <div className="space-y-12 ">
                    <h2 className="text-center text-4xl font-extralight text-[#5c5c5c]">Our <span className="text-[#5b5b5b] font-medium">Category</span></h2>
                    <Divider></Divider>
                    <p className="text-center md:max-w-2xl mx-auto text-[#5c5c5c]">Whether you're into novels, science, history, or kids' books — our library has something for everyone! Browse by category to quickly find the books that match your interests.</p>
                </div>
            </div>
            <div className=" max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">


                {
                    categories?.map((category, index) => <Categories key={index} category={category} ></Categories>)
                }


            </div>
        </div>
    );
};
//  flex flex-col md:flex-row justify-center 
export default OurCategory;