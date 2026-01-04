import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import SweetAlert from "../../components/SweetAlert";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";


const Register = () => {

    const [eyes, setEyes] = useState(false);


    const { authRegister, authProfileUpdate, authGoogleRegister } = useAuth();
    const navigate = useNavigate();

    const handleRegisterSubmit = e => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const initialData = Object.fromEntries(formData.entries());

        // password validation start
        if (initialData.password.length < 6) {
            return SweetAlert('Unsuccessful', 'Password must be at least 6 characters long', 'error')
        }
        if (!/[A-Z]/.test(initialData.password)) {
            return SweetAlert('Unsuccessful', 'Password must include at least one uppercase letter', 'error')
        }
        if (!/[a-z]/.test(initialData.password)) {
            return SweetAlert('Unsuccessful', 'Password must include at least one lowercase letter.', 'error')
        }
        if (!/\d/.test(initialData.password)) {
            return SweetAlert('Unsuccessful', 'Password must include at least one number.', 'error');
        }
        if (!/[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]/.test(initialData.password)) {
            return SweetAlert('Unsuccessful', 'Password must include at least one special character.', 'error');
        }
        // password validation end

        authRegister(initialData.email, initialData.password)
            .then((result) => {
                // console.log(result.user)
                if (result?.user) {
                    // sweetAlert
                    SweetAlert('Successful!', 'You have registered successfully', 'success')
                }


                // Update a user's profile 
                const profile = {
                    displayName: initialData.name,
                    photoURL: initialData.photo
                };
                authProfileUpdate(profile)
                    .then(() => {
                        navigate('/');
                    })
                    .catch(() => {
                        // console.log('err from Update a user', err)
                    })
            })
            .catch((err) => {

                SweetAlert('Registration failed.Please try again.', err.message, 'error')
            })
    };


    const handleGoogleSignup = () => {
        authGoogleRegister()
            .then(() => {
                navigate('/')
            })
            .catch(() => {
                // error 
            })

    };
    return (
        <div className="max-w-7xl mx-auto">
            <div className="hero bg-base-200 md:min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">

                    <div className="card bg-base-100 w-full md:min-w-lg shrink-0 shadow-2xl p-10 md:p-0">
                        <div className="text-center lg:text-left md:pt-10 mb-4">
                            <h1 className="text-5xl font-bold text-center">Register now!</h1>
                        </div>
                        <div className="md:card-body">
                            <form onSubmit={handleRegisterSubmit}>
                                {/* email  */}
                                <fieldset className="fieldset">
                                    <label className="label">Name</label>
                                    <input name="name" type="text" className="input w-full" placeholder="Name" />
                                </fieldset>
                                <fieldset className="fieldset">
                                    <label className="label">Photo</label>
                                    <input name="photo" type="text" className="input w-full" placeholder="Photo URL" />
                                </fieldset>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input name="email" type="email" className="input w-full" placeholder="Email" />
                                </fieldset>
                                <fieldset className="fieldset relative">
                                    <label className="label">Password</label>
                                    <input name="password" type={eyes ? 'password' : 'text'} className="input w-full" placeholder="Password" />

                                    {
                                        eyes
                                            ? <AiOutlineEyeInvisible onClick={() => setEyes(false)} size={23} className="absolute top-9 right-6 z-1" />
                                            : <AiOutlineEye onClick={() => setEyes(true)} size={23} className="absolute top-9 right-6 z-1" />
                                    }

                                    {/* another way  */}
                                    {/* {
                                        eyes
                                            ?
                                            <div>
                                                <input name="password" type="password" className="input w-full" placeholder="Password" />
                                                <AiOutlineEyeInvisible onClick={() => setEyes(false)} size={22} className="absolute top-10 right-6" />
                                            </div>
                                            :
                                            <div>
                                                <input name="password" type="text" className="input w-full" placeholder="Password" />
                                                <AiOutlineEye onClick={() => setEyes(true)} size={22} className="absolute top-10 right-6" />

                                            </div>

                                    } */}
                                </fieldset>
                                <fieldset className="fieldset">
                                    <button className="btn btn-neutral mt-4">Sign up</button>
                                </fieldset>
                            </form>
                        </div>
                        <h2 className="text-center md:pb-10">Already have an account? <Link to={'/signin'} className="text-[#4129d9]">Sign In</Link></h2>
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

export default Register;