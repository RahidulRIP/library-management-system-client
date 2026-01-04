import { useLoaderData } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import SweetAlert from "./SweetAlert";


const UpdateBooks = () => {
    // const { id } = useParams();

    const bookData = useLoaderData();
    // console.log(bookData);

    const axiosSecure = useAxiosSecure();
    const handleUpdateBookData = (e) => {

        e.preventDefault();

        const formData = new FormData(e.target)
        const initialData = Object.fromEntries(formData.entries());

        initialData.quantity = parseInt(initialData.quantity);
        initialData.rating = parseInt(initialData.rating);


        // console.log(initialData);


        // here we updating the book data from (allBooks) components
        axiosSecure.put(`/updateBookData/${bookData._id}`, initialData)
            .then((res) => {

                if (res.data.modifiedCount > 0) {
                    SweetAlert('Successful!', 'You have successfully Updated Book Information', 'success')
                }
            })
    }

    return (
        <div className="max-w-7xl mx-auto">
            <div className="hero bg-base-100  ">
                <div className="hero-content flex-col lg:flex-row-reverse">

                    <div className="card bg-base-100 w-full  shrink-0 shadow-2xl p-10">
                        <div className="text-center lg:text-left pt-10">
                            <h1 className="text-2xl md:text-4xl font-bold text-center">Add Book Information!</h1>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleUpdateBookData}>
                                {/* title  */}
                                <fieldset className="fieldset w-full">
                                    <label className="label">Title :</label>
                                    <input name="title" type="text" className="input w-full" placeholder="Title" defaultValue={bookData.title} />
                                </fieldset>
                                {/* author  */}
                                <fieldset className="fieldset">
                                    <label className="label">Author :</label>
                                    <input name="author" type="text" className="input w-full" placeholder="Author" defaultValue={bookData.author} />
                                </fieldset>
                                {/* category  */}
                                <fieldset className="fieldset">
                                    <label className="label">Category :</label>
                                    <select required name="category" defaultValue={bookData.category} className="select w-full">
                                        <option className="text-warning">{bookData.category}</option>
                                        <option>Art and Music</option>
                                        <option>Biographies & Memoirs</option>
                                        <option>Business</option>
                                        <option>Computers & Technology</option>
                                    </select>
                                </fieldset>
                                {/* quantity */}
                                <fieldset className="fieldset">
                                    <label className="label">Quantity :</label>
                                    <input name="quantity" type="number" className="input w-full" placeholder="Rating" defaultValue={bookData.quantity} />
                                </fieldset>
                                {/* rating  */}
                                <fieldset className="fieldset">
                                    <label className="label">Rating :</label>
                                    <input name="rating" type="number" min={1} max={5} className="input w-full" placeholder="Rating" defaultValue={bookData.rating} />
                                </fieldset>
                                {/* image  */}
                                <fieldset className="fieldset">
                                    <label className="label">Image :</label>
                                    <input name="image" type="text" className="input w-full" placeholder="Image URL" defaultValue={bookData.image} />
                                </fieldset>
                                {/* Submit button  */}
                                <fieldset className="fieldset">
                                    <button className="btn btn-neutral mt-4">Update</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateBooks;