import SweetAlert from "../../components/SweetAlert";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AddBook = () => {

    const axiosSecure = useAxiosSecure();

    const handleAddBookSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target)
        const initialData = Object.fromEntries(formData.entries());


        // we are posting all book information into data base from here 
        axiosSecure.post('/allBooks', initialData)
            .then(res => {
                // console.log(res.data)
                if (res.data.insertedId) {

                    SweetAlert('Successful!', 'You have added book information successfully', 'success');
                }
            })

    }
    return (
        <div className="max-w-7xl mx-auto">
            <div className="hero bg-base-100  ">
                <div className="hero-content flex-col lg:flex-row-reverse w-full">

                    <div className="card bg-base-100 w-full  shrink-0 shadow-2xl">
                        <div className="text-center lg:text-left pt-10">
                            <h1 className="text-2xl md:text-5xl font-bold text-center">Add Book Information!</h1>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleAddBookSubmit}>
                                <div className="md:flex gap-16">
                                    <div className="flex-1">
                                        {/* title  */}
                                        <fieldset className="fieldset w-full">
                                            <label className="label">Title :</label>
                                            <input name="title" type="text" className="input w-full" placeholder="Title" />
                                        </fieldset>
                                        {/* author  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Author :</label>
                                            <input name="author" type="text" className="input w-full" placeholder="Author" />
                                        </fieldset>
                                        {/* category  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Category :</label>
                                            <select name="category" defaultValue="Pick One category" className="select w-full">
                                                <option disabled={true}>Pick One category</option>
                                                <option>Art and Music</option>
                                                <option>Biographies & Memoirs</option>
                                                <option>Business</option>
                                                <option>Computers & Technology</option>
                                            </select>
                                        </fieldset>
                                        {/* format  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Format :</label>
                                            <input name="format" type="text" className="input w-full" placeholder="Format" />
                                        </fieldset>
                                        {/* language  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Language :</label>
                                            <input name="language" type="text" className="input w-full" placeholder="Language" />
                                        </fieldset>
                                        {/* releaseDate  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Date :</label>
                                            <input name="date" type="date" className="input w-full" placeholder="Date" />
                                        </fieldset>
                                    </div>

                                    <div className="flex-1">
                                        {/* publisher  */}
                                        <fieldset className="fieldset text-center">
                                            <label className="label">Publisher :</label>
                                            <input name="publisher" type="text" className="input w-full" placeholder="Publisher" />
                                        </fieldset>

                                        {/* length  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Length :</label>
                                            <input name="length" type="number" className="input w-full" placeholder="Length" />
                                        </fieldset>
                                        {/* weight  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Weight :</label>
                                            <input name="weight" type="number" className="input w-full" placeholder="Weight" />
                                        </fieldset>
                                        {/* rating  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Rating :</label>
                                            <input name="rating" type="text" className="input w-full" placeholder="Rating" />
                                        </fieldset>
                                        {/* image  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Image :</label>
                                            <input name="image" type="text" className="input w-full" placeholder="Image URL" />
                                        </fieldset>
                                        {/* quantity  */}
                                        <fieldset className="fieldset">
                                            <label className="label">Quantity :</label>
                                            <input name="quantity" type="number" className="input w-full" placeholder="Quantity" />
                                        </fieldset>

                                    </div>

                                </div>
                                {/* description  */}
                                <fieldset className="fieldset">
                                    <label className="label">Description :</label>
                                    <textarea name="description" rows={6} className="textarea w-full" placeholder="Description"></textarea>
                                </fieldset>
                                {/* Submit button  */}
                                <fieldset className="fieldset">
                                    <button className="btn btn-neutral mt-4">Submit</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddBook;