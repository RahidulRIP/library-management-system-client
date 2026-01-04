import { useEffect, useState } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import AllBookCard from "../../cardsRelated/AllBookCard";
import AllBookTable from "../../cardsRelated/AllBookTable";



const AllBooks = () => {

    const [allBooks, setAllBooks] = useState([]);
    const [viewMode, setViewMode] = useState('card');
    // console.log(allBooks);




    const axiosSecure = useAxiosSecure() // there is another way to fetching data using axios instance and we will use it as a hook ||

    useEffect(() => {
        // this a way to fetching data 

        // fetch(`https://library-management-system-server-indol.vercel.app/allBooks`)
        //     .then((res) => res.json())
        //     .then((data) => {
        //         console.log(data)
        //     })



        // this is also a way to fetching data using axios

        // axios.get(`https://library-management-system-server-indol.vercel.app/allBooks`)
        //     .then(res => {
        //         console.log(res.data)
        //     })



        // there is another way to fetching data using axios instance and we will use it as a hook ||

        axiosSecure.get(`/allBooks`)
            .then(res => {
                setAllBooks(res.data);
            })



    }, [axiosSecure])

    const handleAvailableBooks = () => {
        const availableBook = allBooks.filter(book => book.quantity > 0)
        setAllBooks(availableBook);
    }


    // this is for toggle the view mode 
    const handleViewSubmit = (e) => {
        e.preventDefault();
        const viewValue = e.target.value;
        setViewMode(viewValue)
    }

    return (
        <div className="max-w-7xl mx-auto mt-5 p-3">



            <div className="">
                <div className="text-center pb-10 md:pb-14 space-y-4">
                    <div>
                        <h2 className="text-xl md:text-4xl font-medium">Displaying {allBooks.length} books </h2>
                    </div>
                    <p className="md:max-w-4xl text-2xl font-light mx-auto">Books offer countless benefits—they expand knowledge, boost imagination, improve focus, and strengthen vocabulary. Reading also reduces stress and enhances empathy by letting us see the world through others’ eyes.</p>
                </div>

                <div className="flex items-center justify-around gap-1 mb-12 md:gap-14 shadow-2xs ">

                    <div>
                        <form onChange={handleViewSubmit}>
                            <select defaultValue="view" className="select">
                                <option disabled={true}>View</option>
                                <option>card</option>
                                <option>table</option>
                            </select>
                        </form>
                    </div>

                    <div>
                        <button onClick={handleAvailableBooks} className="shadow-2xl btn btn-dash  bg-white">Available Books</button>
                    </div>
                </div>
            </div>

            {
                viewMode === 'card'
                    ? <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {
                            allBooks.map(singleBook => <AllBookCard singleBook={singleBook}></AllBookCard>)
                        }
                    </div>
                    : <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {
                            allBooks.map(singleBook => <AllBookTable singleBook={singleBook}></AllBookTable>)
                        }
                    </div>
            }

            {
                viewMode === 'table'
                    ? <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {
                            allBooks.map(singleBook => <AllBookTable singleBook={singleBook}></AllBookTable>)
                        }
                    </div>
                    : <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {
                            allBooks.map(singleBook => <AllBookCard singleBook={singleBook}></AllBookCard>)
                        }
                    </div>
            }
        </div>
    );
};

export default AllBooks;