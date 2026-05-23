import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, LogIn, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [needsVerification, setNeedsVerification] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const [verificationMsg, setVerificationMsg] = useState('');
  const { login, resendVerificationEmail } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(email, password);
    if (!res.success) {
      // Check if it's an email verification issue
      if (res.msg && res.msg.includes('verify')) {
        setNeedsVerification(true);
        setUnverifiedEmail(email);
        setError('');
      } else {
        setError(res.msg);
        setNeedsVerification(false);
      }
    }
  };

  const handleResendVerification = async () => {
    setVerificationMsg('Sending verification email...');
    const res = await resendVerificationEmail(unverifiedEmail);
    if (res.success) {
      setVerificationMsg('Verification email sent! Check your inbox.');
    } else {
      setVerificationMsg(res.msg || 'Failed to resend verification email');
    }
  };

  const handleBackToLogin = () => {
    setNeedsVerification(false);
    setUnverifiedEmail('');
    setEmail('');
    setPassword('');
    setError('');
    setVerificationMsg('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className={`p-3 rounded-2xl ${needsVerification ? 'bg-yellow-100' : 'bg-indigo-100'}`}>
            <MapPin size={40} className={needsVerification ? 'text-yellow-600' : 'text-indigo-600'} />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          {needsVerification ? 'Email Verification Required' : 'Sign in to your account'}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          {!needsVerification && (
            <>
              Or{' '}
              <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
                register for a new account
              </Link>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-100 sm:rounded-2xl sm:px-10">
          {!needsVerification ? (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex gap-2">
                  <AlertCircle size={18} className="flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700">Email address</label>
                <div className="mt-1">
                  <input
                    type="email"
                    required
                    className="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-shadow"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <Link to="/forgot-password" className="text-xs font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="mt-1">
                  <input
                    type="password"
                    required
                    className="appearance-none block w-full px-3 py-2.5 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-shadow"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 items-center gap-2 transition-colors"
                >
                  <LogIn size={18} /> Sign in
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Mail size={32} className="text-yellow-600" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Email Verification Required</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Your email address hasn't been verified yet. Please verify your email to log in.
                </p>
                <p className="text-slate-600 text-sm font-medium">
                  Email: <span className="text-indigo-600">{unverifiedEmail}</span>
                </p>
              </div>

              {verificationMsg && (
                <div className={`p-3 text-sm rounded-lg border ${
                  verificationMsg.includes('sent') 
                    ? 'bg-green-50 text-green-600 border-green-100' 
                    : 'bg-blue-50 text-blue-600 border-blue-100'
                }`}>
                  {verificationMsg}
                </div>
              )}

              <div className="space-y-3">
                <button
                  onClick={handleResendVerification}
                  className="w-full px-4 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Mail size={18} /> Resend Verification Email
                </button>

                <button
                  onClick={handleBackToLogin}
                  className="w-full px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                >
                  Try Another Email
                </button>

                <Link
                  to="/register"
                  className="block px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors text-center"
                >
                  Register New Account
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
