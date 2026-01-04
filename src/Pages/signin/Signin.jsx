import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import SweetAlert from "../../components/SweetAlert";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";

const Signin = () => {
    const [eyes, setEyes] = useState(false);

    const { authSignin, authGoogleRegister } = useAuth();


    const navigate = useNavigate();

    const handleSigninSubmit = e => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const initialData = Object.fromEntries(formData.entries());

        authSignin(initialData.email, initialData.password)
            .then((result) => {



                if (result?.user) {
                    // sweetAlert
                    SweetAlert('Successful!', 'You have login successfully', 'success');
                    navigate('/');
                }
            })
            .catch((err) => {
                SweetAlert('Login failed.Please try again.', err.message, 'error')
            })
        // console.log(initialData)
    }

    const handleGoogleSignup = () => {
        authGoogleRegister()
            .then(() => {
                navigate('/')
            })
            .catch(() => {
                // error 
            })

    }
    return (
        <div className="max-w-7xl mx-auto">
            <div className="hero bg-base-200 md:min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">

                    <div className="card bg-base-100 w-full md:min-w-lg shrink-0 shadow-2xl p-10 md:p-0">
                        <div className="text-center lg:text-left">
                            <h1 className="text-5xl font-bold text-center pt-6">Login now!</h1>
                        </div>
                        <div className="md:card-body">
                            <form onSubmit={handleSigninSubmit}>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input name="email" type="email" className="input w-full" placeholder="Email" />
                                </fieldset>
                                <fieldset on className="fieldset relative">
                                    <label className="label">Password</label>
                                    <input name="password" type={eyes ? 'text' : 'password'} className="input w-full" placeholder="Password" />

                                    {
                                        eyes
                                            ? <AiOutlineEye onClick={() => setEyes(false)} size={23} className="absolute top-9 right-4 z-1" />
                                            : <AiOutlineEyeInvisible onClick={() => setEyes(true)} size={23} className="absolute top-9 right-4 z-1" />
                                    }

                                </fieldset>
                                <fieldset className="fieldset">
                                    <div><a className="link link-hover">Forgot password?</a></div>
                                    <button className="btn btn-neutral mt-4">Login</button>
                                </fieldset>
                            </form>
                        </div>
                        <h2 className="md:text-center pb-6">Don’t have an account? <Link to={'/register'} className="text-[#4129d9]">Sign Up</Link></h2>

                        <div className="mx-auto pb-3">
                            <button
                                onClick={handleGoogleSignup}
                                className="btn btn-outline flex items-center gap-2"
                            >
                                <FcGoogle size={20} />
                                Continue with Google
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Signin;