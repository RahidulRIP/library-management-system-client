import { Link, useParams } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { useEffect, useState } from "react";
import Rating from "react-rating";
import Modal from "../components/Modal";

const BookCardDetails = () => {

    const [singleBookData, setSingleBookData] = useState([])

    const { author, category, description, format, image, language, length, publisher, releaseDate, title, weight, _id, quantity, rating } = singleBookData;


    // here getting single book data from the db when we click in the see the book button start
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    
    // useEffect(() => {

    //     axiosSecure.get(`/allBooks/${id}`)
    //         .then(res => {
    //             setSingleBookData(res.data);
    //         })



    // }, [axiosSecure, id])

    // This function is created to be passed to the modal component and used to update the available book quantity.
    const quantityDataReload = () => {

        axiosSecure.get(`/allBooks/${id}`)
            .then(res => {
                setSingleBookData(res.data);

            })
    }

// by this use effect called that quantityDataReload function 
    useEffect(() => {
        quantityDataReload()
    }, [])
    // here getting single book data from the db when we click in the see the book button end

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center  lg:flex-row border-3 border-[#d6d6d6] hover:border-[#fec826] transition-transform duration-500 ease-in-out hover:-translate-y-3 gap-2 lg:gap-4 shadow-lg">
                <div className="md:min-w-lg md:h-[41rem]">
                    <img className=" size-full object-cover  p-4" src={image} alt="" />
                </div>
                <div className="flex flex-col lg:p-2 p-4 gap-2">
                    <h2 className="text-xl font-medium">Name: <span className="text-base font-normal">{title}</span></h2>
                    <h2 className="text-xl font-medium"> Author Name: <span className="text-base font-normal">{author}</span></h2>
                    <h2 className="text-xl font-medium">Category: <span className="text-base font-normal">{category}</span></h2>
                    <h2 className="text-xl font-medium">Publisher: <span className="text-base font-normal">{publisher}</span></h2>
                    <h2 className="text-xl font-medium">Language: <span className="text-base font-normal">{language}</span></h2>
                    <h2 className="text-xl font-medium">Length: <span className="text-base font-normal">{length}</span></h2>
                    <h2 className="text-xl font-medium">Format: <span className="text-base font-normal">{format}</span></h2>
                    <h2 className="text-xl font-medium">Weight: <span className="text-base font-normal">{weight}</span></h2>
                    <h2 className="text-xl font-medium">Description: <span className="text-base font-normal">{description}</span></h2>
                    {
                        quantity < 1
                            ? <h2 className="text-xl font-medium text-red-500">Available Quantity: <span className="text-lg font-bold  ">{quantity}</span></h2>
                            : <h2 className="text-xl font-medium">Available Quantity: <span className="text-base font-normal">{quantity}</span></h2>
                    }

                    <h2 className="text-xl font-medium">ReleaseDate: <span className="text-base font-normal">{releaseDate}</span></h2>

                    {/* <h2 className="text-xl font-medium">Rating:
                        <span className="text-base font-normal">
                         <ReactStars count={5}
                                value={rating}
                                size={24}
                                half={true}
                                color2={'#ffd700'}></ReactStars>
                        </span>
                    </h2> */}
                    <h2 className="text-xl font-medium">Rating:
                        <span className="text-base font-normal">
                            <Rating
                                initialRating={rating}
                                emptySymbol={<span className="text-gray-400 text-xl">☆</span>}
                                fullSymbol={<span className="text-yellow-500 text-xl">★</span>}
                            />
                        </span>
                    </h2>
                    {/* Clicking this button should navigate to the BookCardDetails component and pass the ID of the book that was clicked.  */}

                    <div className="text-[#4d62d2] py-2 text-lg font-light border border-gray-300 shadow-lg hover:bg-[#fec826] text-center">
                        <Modal key={_id} singleBookData={singleBookData} quantityDataReload={quantityDataReload}></Modal>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BookCardDetails;