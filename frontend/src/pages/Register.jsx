import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, UserPlus, Mail, ArrowRight } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [showVerificationPrompt, setShowVerificationPrompt] = useState(false);
  const { register, resendVerificationEmail } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'Registering...', type: 'info' });
    const res = await register(name, email, password);
    if (res.success) {
      setRegisteredEmail(email);
      setShowVerificationPrompt(true);
      setMsg({ text: res.msg, type: 'success' });
      // Clear form
      setName('');
      setEmail('');
      setPassword('');
    } else {
      setMsg({ text: res.msg, type: 'error' });
    }
  };

  const handleResendVerification = async () => {
    setMsg({ text: 'Sending verification email...', type: 'info' });
    const res = await resendVerificationEmail(registeredEmail);
    if (res.success) {
      setMsg({ text: 'Verification email has been resent. Check your inbox!', type: 'success' });
    } else {
      setMsg({ text: res.msg, type: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-indigo-600">
          <MapPin size={48} />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Create a new account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Or{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
            sign in to your existing account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-100 sm:rounded-xl sm:px-10">
          {!showVerificationPrompt ? (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {msg.text && (
                <div className={`p-3 text-sm rounded-md border ${
                  msg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 
                  msg.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 
                  'bg-blue-50 text-blue-600 border-blue-100'
                }`}>
                  {msg.text}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-slate-700">Full Name</label>
                <div className="mt-1">
                  <input
                    type="text"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Email address</label>
                <div className="mt-1">
                  <input
                    type="email"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <div className="mt-1">
                  <input
                    type="password"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 items-center gap-2 transition-colors"
                >
                  <UserPlus size={18} /> Register
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="p-3 bg-green-100 rounded-full">
                  <Mail size={32} className="text-green-600" />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Check Your Email!</h3>
                <p className="text-slate-600 mb-4">
                  We've sent a verification link to <strong>{registeredEmail}</strong>
                </p>
                {msg.text && (
                  <div className={`p-3 text-sm rounded-md border mb-4 ${
                    msg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 
                    msg.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 
                    'bg-blue-50 text-blue-600 border-blue-100'
                  }`}>
                    {msg.text}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <p className="text-sm text-slate-600">
                  Click the link in your email to verify your account and activate it.
                </p>
                <p className="text-xs text-slate-500">
                  The verification link expires in 24 hours.
                </p>
              </div>

              <div className="border-t pt-6 space-y-3">
                <button
                  onClick={handleResendVerification}
                  className="w-full px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md font-medium hover:bg-indigo-50 transition-colors text-sm"
                >
                  Resend Verification Email
                </button>

                <button
                  onClick={() => {
                    setShowVerificationPrompt(false);
                    setRegisteredEmail('');
                    setMsg({ text: '', type: '' });
                  }}
                  className="w-full px-4 py-2 bg-slate-100 text-slate-700 rounded-md font-medium hover:bg-slate-200 transition-colors text-sm"
                >
                  Register Another Account
                </button>

                <Link
                  to="/login"
                  className="flex items-center justify-center w-full px-4 py-2 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 transition-colors text-sm gap-2"
                >
                  Go to Login <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
