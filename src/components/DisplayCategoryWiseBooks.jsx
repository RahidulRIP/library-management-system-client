import { useEffect, useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { useParams } from "react-router-dom";
import BookCard from "../cardsRelated/BookCard";

const DisplayCategoryWiseBooks = () => {

    const { category } = useParams();
    const decodedCategory = encodeURIComponent(category);
    // console.log(decodedCategory);

    const [allBooks, setALLBooks] = useState([]);

    // console.log(allBooks);


    const axiosSecure = useAxiosSecure();

    // here get the just categories names only 
    useEffect(() => {
        axiosSecure.get(`/allBooks?category=${decodedCategory}`)
            .then(res => {
                setALLBooks(res.data);
            })
    }, [axiosSecure, decodedCategory]);


    return (
        <div className="max-w-7xl mx-auto my-26">
            <h2 className="text-4xl font-medium text-center mb-10">The total number of books in the {category} category is {allBooks.length}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {
                    allBooks.map(book => <BookCard key={book._id} book={book}></BookCard>)
                }
            </div>

        </div>
    );
};

export default DisplayCategoryWiseBooks;