import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../Pages/home/Home";
import Signin from "../Pages/signin/Signin";
import Register from "../Pages/register/Register";
import AllBooks from "../Pages/allBooks/AllBooks";
import AddBook from "../Pages/addBook/AddBook";
import DisplayCategoryWiseBooks from "../components/DisplayCategoryWiseBooks";
import BookCardDetails from "../cardsRelated/BookCardDetails";
import PrivateRoute from "./PrivateRoute";
import BorrowedBooks from "../Pages/borrowedBooks/BorrowedBooks";
import UpdateBooks from "../components/UpdateBooks";
import Error from "../components/Error";


const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        errorElement: <Error></Error>,
        children: [
            {
                path: '/',
                element: <Home></Home>
            },
            {
                path: 'signin',
                element: <Signin></Signin>
            },
            {
                path: 'register',
                element: <Register></Register>
            },
            {
                path: 'allBooks',
                element:
                    <PrivateRoute>
                        <AllBooks></AllBooks>
                    </PrivateRoute>

            },
            {
                path: 'addBook',
                element:
                    <PrivateRoute>
                        <AddBook></AddBook>
                    </PrivateRoute>
            },
            {
                path: '/displayCategoriesBooks/:category',
                element: <DisplayCategoryWiseBooks></DisplayCategoryWiseBooks>
            },
            {
                path: '/bookCardDetails/:id',
                element:
                    <PrivateRoute>
                        <BookCardDetails></BookCardDetails>
                    </PrivateRoute>
            },
            {
                path: 'borrowedBooks',
                element:
                    <PrivateRoute>
                        <BorrowedBooks></BorrowedBooks>
                    </PrivateRoute>
            },
            {
                path: '/updateBooks/:id',
                element:<UpdateBooks></UpdateBooks>,
                loader: ({ params }) => fetch(`https://library-management-system-server-indol.vercel.app/allBooks/${params.id}`)

            }
        ]

    }
])

export default router;