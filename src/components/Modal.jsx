import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import SweetAlert from "./SweetAlert";

const Modal = ({ singleBookData, quantityDataReload }) => {

    const { user } = useAuth();
    const { title, _id, quantity } = singleBookData;
    // console.log(user);
    // console.log(singleBookData);


    const axiosSecure = useAxiosSecure();


    const userName = user.displayName;
    const userEmail = user.email;

    const handleModalSubmit = (e) => {

        e.preventDefault();

        // time management start
        const today = new Date();

        const convertedTodayDate = today.toISOString().split('T')[0];

        const returnDate = e.target.modalDate.value;

        if (returnDate < convertedTodayDate) {
            document.getElementById('my_modal_5').close();   // closing the modal
            return (SweetAlert('Error!', `Please make sure the date is valid`, 'error'))
        }
        //  time management end 

        const bookId = _id;
        const BorrowedBooksData = {
            userName,
            userEmail,
            returnDate,
            bookId,
            convertedTodayDate
        };

        // this post help to posting the data in the borrowedDateDB collection 
        axiosSecure.post(`/borrowedDate`, BorrowedBooksData)
            .then((res) => {

                if (res?.data?.success === false) {
                    return (SweetAlert('Unsuccessful!', 'You have already borrowed this book', 'error'))
                } else {
                    // this patch is helping to decreasing the quantity value start 
                    axiosSecure.patch(`/decreaseQuantity/${_id}`)
                        .then(res => {
                            // console.log(res.data)
                            if (res.data.modifiedCount > 0) {
                                document.getElementById('my_modal_5').close();     // closing the modal
                                SweetAlert('Successful!', `You have successfully borrowed the ${title} book.`, 'success')

                                // updating the book quantity by calling this function 
                                quantityDataReload();
                            }
                        });
                    // this is helping to decreasing the quantity value end
                }



            })



        document.getElementById('my_modal_5').close();     // closing the modal


        // '''''''''''''''''''''''''

        // '''''''''''''''''''''''''

    }


    return (
        <div>
            <div className="">
                {
                    quantity < 1
                        ? <>
                            <button className="w-full cursor-not-allowed opacity-50" disabled>Borrow</button>
                        </>
                        : <button className="w-full" onClick={() => document.getElementById('my_modal_5').showModal()}>Borrow</button>
                }
            </div>

            <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                    <form onSubmit={handleModalSubmit}>
                        <fieldset className="flex flex-col gap-2 items-start">
                            <label htmlFor="" className="text-black font-medium text-2xl">Name:</label>
                            <input type="text" defaultValue={userName} className="input w-full  text-black  text-lg font-normal" readOnly />
                        </fieldset>
                        <fieldset className="flex flex-col items-start pt-6 gap-2">
                            <label htmlFor="" className="text-black font-medium text-2xl">Email:</label>
                            <input type="Email" defaultValue={userEmail} className="input w-full text-black text-lg font-normal" readOnly />
                        </fieldset>
                        <fieldset className="flex flex-col items-start pt-6 gap-2">
                            <label htmlFor="" className="text-black font-medium text-2xl">Return Date:</label>
                            <input name="modalDate" type="date" className="input w-full text-black text-lg font-normal" required />
                        </fieldset>
                        <fieldset className="mt-6">
                            <button className="btn w-full btn-primary">Submit</button>
                        </fieldset>
                    </form>
                </div>

                {/* Backdrop click to close modal */}
                <form method="dialog" className="modal-backdrop">
                    <button></button>
                </form>
            </dialog>
        </div>
    );
};

export default Modal;