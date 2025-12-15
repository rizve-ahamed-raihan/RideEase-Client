import { sendPasswordResetEmail } from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase.init';
import { use, useRef, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { AuthContext } from '../provider/AuthContext';
import { Helmet } from '@dr.pogodin/react-helmet';


const Login = () => {

    const [errorMessage, setErrorMessage] = useState('');
    const emailRef = useRef();
    const navigate = useNavigate();
    const {signinUser, googleLogin} = use(AuthContext)

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        setErrorMessage('');

        signinUser(email, password)
            .then((result) => {
                console.log(result);
                if (!result.user.emailVerified) {
                    alert('Your email is not verified. Please verify your email before logging in.');
                }
                else { navigate('/dashboard', { replace: true }); }

            })
            .catch((error) => {
                console.log(error);
                setErrorMessage(error.message);
            });
    }

    const handleForgetPassword = () => {
        const email = emailRef.current.value;

        setErrorMessage('');
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert('Password reset email sent. Please check your inbox.');
            })
            .catch((error) => {
                console.log(error);
                setErrorMessage(error.message);
            });
    }
    const handleGoogleLogin =()=>{
         googleLogin()
         .then(result =>{
            console.log(result);
            navigate('/dashboard',{replace:true});
         })
         .catch(error =>{
            console.log(error);
            setErrorMessage(error.message);
         })
    }
    return (
        <div className="hero bg-[#19a69f] min-h-screen"> 
        <Helmet>
            <title>Login | RideEase</title>
        </Helmet>
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="card  w-full max-w-sm shrink-0 shadow-2xl p-8 flex items-center">
                    <img src="/RideEase.png" className='rounded-[12px]' alt="" />
                    <h3 className='font-alansans text-[24px] text-white'>Sign In to Your Account</h3>
                    <form onSubmit={handleLogin} action="" className='w-full'>
                        <div className="card-body">
                            <fieldset className="fieldset">
                                <label className="label text-white text-[14px] font-roboto">Email</label>
                                <input type="email" name='email' ref={emailRef} className="input" placeholder="Email" />
                                <label className="label text-white text-[14px] font-roboto">Password</label>
                                <input type="password" name='password' className="input" placeholder="Password" />
                                <button className="btn bg-base-300 font-roboto text-[#19a69f] text-[18px] mt-4">Sign in</button>
                                <div onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></div>
                            </fieldset>
                            <button onClick={handleGoogleLogin} className='btn w-full'><FcGoogle className='text-4xl' />Sign in with Google</button>
                        </div>
                    </form>

                    <NavLink to="/register"><h3 className='text-white text-[14px] font-roboto'>Don't have an account? <u className='link link-hover'>Register Now</u></h3></NavLink>
                    {errorMessage && <p className='text-red-500 text-[14px] font-roboto mt-2'>{errorMessage}</p>}
                </div>
            </div>
        </div>
    );
};

export default Login;