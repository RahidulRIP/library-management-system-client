import Rating from "react-rating";
import { Link } from "react-router-dom";
// import ReactStars from "react-stars";

const BookCard = ({ book }) => {
    // console.log(book);
    const { author, category, image, title, _id, quantity, rating } = book;
    return (
        <div>
            <div className="flex flex-col items-center lg:flex-row border-3 border-[#d6d6d6] hover:border-[#fec826] transition-transform duration-500 ease-in-out hover:-translate-y-3 gap-2 lg:gap-4 shadow-lg m-2.5 ">
                <div className="w-80 h-[25rem]">
                    <img className=" size-full object-cover  p-4" src={image} alt="" />
                </div>
                <div className="flex flex-col gap-4 md:gap-8 lg:p-2 p-4">
                    <h2 className="text-xl font-medium">Name: <span className="text-base font-normal">{title}</span></h2>
                    <h2 className="text-xl font-medium"> Author Name: <span className="text-base font-normal">{author}</span></h2>
                    <h2 className="text-xl font-medium">Category: <span className="text-base font-normal">{category}</span></h2>
                    {
                        quantity < 1
                            ? <h2 className="text-xl font-medium text-red-500">Available Quantity: <span className="text-lg font-bold  ">{quantity}</span></h2>
                            : <h2 className="text-xl font-medium">Available Quantity: <span className="text-base font-normal">{quantity}</span></h2>
                    }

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
                    <Link to={`/bookCardDetails/${_id}`}><button className="text-[#4d62d2] text-lg font-light btn hover:bg-[#fec826]">See the Book</button></Link>
                </div>
            </div>
        </div>
    );
};

export default BookCard;