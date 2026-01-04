import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "../components/Loader";

const PrivateRoute = ({ children }) => {
    const { user, loader } = useAuth();

    if (user?.email) {
        return children;
    }
    if (loader) {
        return <Loader></Loader>
    }

    return <Navigate to={'/signin'}></Navigate>
};

export default PrivateRoute;