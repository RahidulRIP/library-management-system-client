
import { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import BorrowedBookCard from "../../cardsRelated/BorrowedBookCard";



const BorrowedBooks = () => {

    const [selectedBorrowedBooks, setSelectedBorrowedBooks] = useState([]);

    const { user } = useAuth();

    const axiosSecure = useAxiosSecure();


    // getting selected borrowed book data as their user email from borrowedDate data base collection start here
    const borrowedDataReload = () => {
        axiosSecure.get(`/borrowedData/${user?.email}`)
            .then(res => {
                setSelectedBorrowedBooks(res.data);
            });
    }

    useEffect(() => {
        borrowedDataReload();
    }, [])
    // getting selected borrowed book data as their user email from borrowedDate data base collection end here

    return (
        <div >
            <div className="py-5 text-center text-4xl ">
                <h2>Total borrowed books by you {selectedBorrowedBooks.length}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto gap-3 p-2.5 md:p-0">
                {
                    selectedBorrowedBooks.map(borrowedBooksData => <BorrowedBookCard key={borrowedBooksData._id} borrowedBooksData={borrowedBooksData} borrowedDataReload={borrowedDataReload}></BorrowedBookCard>)
                }
            </div>
        </div>
    );
};

export default BorrowedBooks;