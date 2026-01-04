import Rating from "react-rating";
import useAxiosSecure from "../hooks/useAxiosSecure";
import SweetAlert from "../components/SweetAlert";
import Swal from "sweetalert2";


const BorrowedBookCard = ({ borrowedBooksData, borrowedDataReload }) => {

    const { category, image, title, _id, quantity, rating, borrowDate, returnDate } = borrowedBooksData;

   

    const axiosSecure = useAxiosSecure()
    const handleReturnButton = () => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, return it!"
        }).then((result) => {
            if (result.isConfirmed) {

                // this is for delete the data from borrowedDb collection after pressing in the delete button 
                axiosSecure.delete(`/returnBookDelete/${_id}`)
                    .then(res => {

                        if (res.data.deletedCount > 0) {
                            Swal.fire({
                                title: "Return!",
                                text: "Your book has been returned .",
                                icon: "success"
                            });


                            // this is for increase the quantity after pressing in delete button 
                            axiosSecure.patch(`/returnBook/${_id}`)
                                .then(() => {

                                    borrowedDataReload();
                                })
                        }
                    })
            }
        });
        
    }

    return (
        <div className=" mb-10 m-1">

            <div className="flex flex-col items-center lg:flex-row border-3 border-[#d6d6d6] hover:border-[#fec826] transition-transform duration-500 ease-in-out hover:-translate-y-3 gap-2 md:gap-0 shadow-lg">
                <div className="w-74 md:w-80 h-[25rem]">
                    <img className=" size-full object-cover  p-4" src={image} alt="" />
                </div>
                <div className="flex flex-col gap-4 lg:p-2 p-4">
                    <h2 className="text-xl font-medium">Name: <span className="text-base font-normal">{title}</span></h2>
                    <h2 className="text-xl font-medium">Category: <span className="text-base font-normal">{category}</span></h2>
                    <h2 className="text-xl font-medium">Borrowed Date: <span className="text-base font-normal">{borrowDate}</span></h2>
                    <h2 className="text-xl font-medium">Return Date: <span className="text-base font-normal">{returnDate}</span></h2>
                    {
                        quantity < 1
                            ? <h2 className="text-xl font-medium text-red-500">Available Quantity: <span className="text-lg font-bold  ">{quantity}</span></h2>
                            : <h2 className="text-xl font-medium">Available Quantity: <span className="text-base font-normal">{quantity}</span></h2>
                    }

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
                    <button onClick={handleReturnButton} className="text-[#4d62d2] text-lg font-light btn hover:bg-[#fec826]">Return Book</button>
                </div>
            </div>
        </div>
    );
};

export default BorrowedBookCard;