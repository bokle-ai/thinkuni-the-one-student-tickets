import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../shared/Header';
import Footer from '../shared/Footer';
import { FaRegCheckCircle } from "react-icons/fa";
import { MdOutlineErrorOutline } from "react-icons/md";


const VerificationPage = () => {
    const [status, setStatus] = useState('loading');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const params = new URLSearchParams(location.search);


    function successpage () {
        return (
            <>
                <Header />
                <div className="flex h-screen items-center justify-center bg-gray-50">
                    <div className="border border-green-500 bg-white text-black px-6 py-11 rounded-lg w-[80%] max-w-md text-center shadow-2xl">
                        <div className="flex items-center justify-center mb-3">
                        <FaRegCheckCircle className="h-8 w-10 text-green-500"/>
                        </div>
                        <strong className="text-2xl font-semibold text-green-600">Verification Successful!</strong>
                        <p className='mt-3 text-gray-600'>Your email has been verified. You will be redirected to the sign-in page shortly...</p>
                    </div>
                </div>
                <Footer />
            </>
        );
    };

    useEffect(() => {
        const emailVerified = params.get('email_verified');
        const error = params.get('error');
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');

        if (accessToken && refreshToken) {
            localStorage.setItem('uuid', accessToken);
            localStorage.setItem('ruid', refreshToken);
            return navigate('/my-account');
        }else {
            setStatus('error');
            const error = params.get('error') || 'Unknown error occurred.';
            setErrorMessage(decodeURIComponent(error) ||  error);
        }



        if (emailVerified === 'true') {
            setStatus('success');                       
        } else if (error) {
            setStatus('error');
            setErrorMessage(decodeURIComponent(error));
        } else {
            setStatus('error');
            setErrorMessage('Unknown error occurred during email verification.');
        }
    }, [location, navigate]);

    if (status === 'loading') {
        return (
            <>
            <Header />
            <div className="flex h-screen items-center justify-center">Verifying your email...</div>
            <Footer />
            </>   
        );
    }

    if (status === 'success') {
        setTimeout(() => {
            navigate('/sign-in');
        }, 4000);
        return successpage();
    }

    if (status === 'error') {
        return (
            <>
            <Header />
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <div className="border border-red-500 bg-white text-black px-6 py-11 rounded-lg w-[80%] max-w-md text-center shadow-2xl">
                    <div className="flex items-center justify-center mb-3">
                        <MdOutlineErrorOutline className="h-8 w-10 text-red-500"/>
                    </div>
                    <strong className="text-2xl font-semibold text-red-600">Verification Failed!</strong>
                    <p className="mt-3 text-gray-600">{errorMessage || "An unexpected error occurred. Please try again."}</p>
                    <button 
                        className="mt-5 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition duration-200"
                        onClick={() => navigate('/sign-up')}
                    >
                        Back to Login
                    </button>
                </div>
            </div>
            <Footer />
            </>
        );
    }

    return null;
};

export default VerificationPage;

