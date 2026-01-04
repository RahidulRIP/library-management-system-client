import axios from "axios";
import { useEffect } from "react";
import SweetAlert from "../components/SweetAlert";
import useAuth from "./useAuth";



const axiosInstance = axios.create({
    baseURL: 'https://library-management-system-server-indol.vercel.app',
    withCredentials: true,
});

const useAxiosSecure = () => {

    const { authLogout } = useAuth()

    useEffect(() => {
        axiosInstance.interceptors.response.use(response => {
            return response;
        }, error => {
            // this is now just preventing borrow a book twice 
            if (error.response && (error.status === 401 || error.status === 403)) {

                authLogout()
                    .then(() => {
                        SweetAlert('Error', (error.response.data.message), 'error');




                    })
                    .catch(() => {
                        // error 
                    })
            };

            return Promise.reject(error);
        });

    }, [authLogout])

    return axiosInstance;
};

export default useAxiosSecure;