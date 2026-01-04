import { useEffect, useState } from "react";
import AuthContext from "../authContext/AuthContext";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from "../../firebase/Firebase.init";

import axios from "axios";




const AuthProvider = ({ children }) => {


    const [user, setUser] = useState(null);
    const [loader, setLoader] = useState(true);
    // console.log(user);
    // console.log(user);  

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);


            // this is for set jwt token in the cookies of application 
            if (currentUser?.email) {

                const user = { email: currentUser?.email };

                axios.post('https://library-management-system-server-indol.vercel.app/jwt', user, { withCredentials: true })
                    .then(() => {
                        setLoader(false);
                    })

            }

            // this is for clear the jwt token after logout 
            else {
                axios.post('https://library-management-system-server-indol.vercel.app/logout', {}, { withCredentials: true })
                    .then(() => {
                        setLoader(false);;
                    })
            }



        })
        return () => unsubscribe();
    }, []);

    // Sign up new users
    const authRegister = (email, password) => {
        setLoader(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // Update a user's profile
    const authProfileUpdate = (profile) => {
        setLoader(true);
        return updateProfile(auth.currentUser, profile)
    }



    // Sign in existing users 
    const authSignin = (email, password) => {
        setLoader(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    // To sign out a user 
    const authLogout = () => {
        setLoader(true);
        return signOut(auth);
    };

    // google signUp user
    const googleProvider = new GoogleAuthProvider();
    const authGoogleRegister = () => {
        setLoader(true);
        return signInWithPopup(auth, googleProvider);
    }





    const allAuthData = {
        user,
        setUser,
        loader,
        setLoader,
        authRegister,
        authSignin,
        authLogout,
        authGoogleRegister,
        authProfileUpdate
    };

    return (
        <div>
            <AuthContext.Provider value={allAuthData}>
                {children}
            </AuthContext.Provider>
        </div>
    );
};

export default AuthProvider;