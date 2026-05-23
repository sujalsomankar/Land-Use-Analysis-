import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle, AlertCircle, Loader, Mail } from 'lucide-react';

const VerifyEmail = () => {
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('Verifying your email...');
  const { token } = useParams();
  const navigate = useNavigate();
  const { verifyEmail } = useContext(AuthContext);

  useEffect(() => {
    const verifyEmailToken = async () => {
      if (!token) {
        setStatus('error');
        setMessage('Invalid verification link');
        return;
      }

      const res = await verifyEmail(token);
      if (res.success) {
        setStatus('success');
        setMessage(res.msg);
        setTimeout(() => navigate('/login'), 3000);
      } else {
        setStatus('error');
        setMessage(res.msg || 'Email verification failed');
      }
    };

    verifyEmailToken();
  }, [token, verifyEmail, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className={`p-3 rounded-2xl ${
            status === 'verifying' ? 'bg-blue-100' :
            status === 'success' ? 'bg-green-100' :
            'bg-red-100'
          }`}>
            {status === 'verifying' && (
              <Loader size={40} className="text-blue-600 animate-spin" />
            )}
            {status === 'success' && (
              <CheckCircle size={40} className="text-green-600" />
            )}
            {status === 'error' && (
              <AlertCircle size={40} className="text-red-600" />
            )}
          </div>
        </div>

        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          {status === 'verifying' && 'Verifying Email'}
          {status === 'success' && 'Email Verified!'}
          {status === 'error' && 'Verification Failed'}
        </h2>

        <p className="mt-2 text-center text-sm text-slate-600">
          {message}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-100 sm:rounded-2xl sm:px-10">
          {status === 'success' && (
            <div className="text-center">
              <p className="text-slate-600 mb-6">
                Your email has been successfully verified. You'll be redirected to the login page shortly.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
              >
                Go to Login
              </Link>
            </div>
          )}

          {status === 'error' && (
            <div className="text-center">
              <p className="text-slate-600 mb-6">
                The verification link may have expired or is invalid. Please request a new verification email.
              </p>
              <div className="space-y-3">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors w-full"
                >
                  <Mail size={18} className="mr-2" /> Request New Link
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-6 py-2.5 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-colors w-full"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          )}

          {status === 'verifying' && (
            <div className="text-center">
              <p className="text-slate-600">
                Please wait while we verify your email address...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
