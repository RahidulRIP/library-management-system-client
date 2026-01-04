import { Link } from "react-router-dom";


const AllBookTable = ({ singleBook }) => {
    return (
        <div>
            <div className="overflow-x-auto border border-gray-300 rounded-lg">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Author</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        <tr>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask  h-32  w-22 rounded-2xl">
                                            <img
                                                src={singleBook.image}
                                                alt="Avatar Tailwind CSS Component" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{singleBook.title}</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span className="">{singleBook.author}</span>
                            </td>
                            <td>{singleBook.category}</td>
                            <td>{singleBook.quantity}</td>
                            <th>
                                <Link to={`/updateBooks/${singleBook._id}`}><button className="text-[#4d62d2] font-light btn hover:bg-[#fec826]">Update</button></Link>
                            </th>
                        </tr>

                    </tbody>
                    {/* foot */}
                    <tfoot>
                        <tr>
                            <th>Name</th>
                            <th>Author</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th></th>

                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export default AllBookTable;