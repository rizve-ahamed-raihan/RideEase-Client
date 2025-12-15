import { NavLink, useNavigate } from 'react-router-dom';
import { sendEmailVerification } from 'firebase/auth';
import { use, useState } from 'react';
import { AuthContext } from '../provider/AuthContext';
import { Helmet } from '@dr.pogodin/react-helmet';

const Register = () => {

    const { createUser, setUser, updateUser } = use(AuthContext);


    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');




    const navigate = useNavigate();
    const handleRegister = (e) => {
        e.preventDefault();
        const name = e.target.full_name.value;
        const image = e.target.imageURL.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        setSuccess(false);
        setErrorMessage('');

        // Password validation
        const passUpper = /(?=.*[A-Z])/;
        const passLower = /(?=.*[a-z])/;
        const passNumber = /(?=.*\d)/;
        const passSpecial = /(?=.*[!@#$%^&*(),.?":{}|<>])/;
        const passLength = /.{8,}/;

        if (!passLength.test(password)) {
            setErrorMessage('Password must be at least 8 characters long.');
            return;
        }

        if (!passUpper.test(password)) {
            setErrorMessage('Password must contain at least one uppercase letter.');
            return;
        }
        if (!passLower.test(password)) {
            setErrorMessage('Password must contain at least one lowercase letter.');
            return;
        }
        if (!passNumber.test(password)) {
            setErrorMessage('Password must contain at least one number.');
            return;
        }
        if (!passSpecial.test(password)) {
            setErrorMessage('Password must contain at least one special character.');
            return;
        }



        createUser(email, password)
            .then((result) => {
                console.log(result);
                updateUser({
                    displayName: name,
                    photoURL: image
                })
                    .then(() => { setSuccess(true); })
                    .catch(error => {
                        setErrorMessage(error.message);
                    })
                sendEmailVerification(result.user)
                    .then(() => {
                        setSuccess(true);
                        navigate('/login', { replace: true });
                        alert('Verification email sent. Please check your inbox.');
                    })
                    .catch((error) => {
                        console.log(error);
                        setErrorMessage(error.message);
                    });
                setUser(result.user);

            });
    }

    return (
        <div className="hero bg-[#19a69f] min-h-screen">
            <Helmet>
                <title>Register | RideEase</title>
            </Helmet>
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="card  w-full max-w-sm shrink-0 shadow-2xl p-8 flex items-center">
                    <img src="/RideEase.png" className='rounded-[12px]' alt="" />
                    <h3 className='font-alansans text-[24px] text-white'>Create Your First Account</h3>
                    <form onSubmit={handleRegister} action="" className='w-full'>
                        <div className="card-body">
                            <fieldset className="fieldset">
                                <label className="label text-white text-[14px] font-roboto">Full Name</label>
                                <input type="text" name='full_name' className="input" placeholder="Full Name" />
                                <label className="label text-white text-[14px] font-roboto">Image</label>
                                <input type="text" name='imageURL' className="input" placeholder="image URL" />
                                <label className="label text-white text-[14px] font-roboto">Email</label>
                                <input type="email" name='email' className="input" placeholder="Email" />
                                <label className="label text-white text-[14px] font-roboto">Password</label>
                                <input type="password" name='password' className="input" placeholder="Password" />
                                <button className="btn bg-base-300 font-roboto text-[#19a69f] text-[18px] mt-4">Register</button>
                            </fieldset>
                        </div>
                    </form>
                    <NavLink
                        to="/login">
                        <h3
                            className='text-white text-[14px] font-roboto'>Already have an account?
                            <u
                                className='link link-hover'>
                                Sign in Now</u>
                        </h3>
                    </NavLink>



                    {errorMessage && <p className='text-red-500 text-[14px] font-roboto mt-2'>{errorMessage}</p>}
                    {success && <p className='text-green-500 text-[14px] font-roboto mt-2'>User created successfully!</p>}
                </div>
            </div>
        </div>
    );
};

export default Register;