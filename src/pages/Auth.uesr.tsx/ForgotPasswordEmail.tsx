import React from 'react'
import { Link } from 'react-router-dom';

const ForgotPasswordEmail = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic gửi email reset mật khẩu
    console.log('Sending reset password email...');
    // Chuyển hướng đến trang kiểm tra email
    // navigate('/forgot-password/check-mail'); 
  };

  return (
    <div className='w-full p-4'>
      <div className='flex justify-start items-center mb-6'>
        <Link to="/login" className="text-gray-600 hover:text-pink-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className='text-2xl font-semibold grow text-center pr-6'>Forgot Password?</h1>
      </div>

      <img src="/images/illustration-forgot-password.png" alt="Forgot Password" className='mx-auto p-4 h-32 w-32 object-contain'/> {/* Ảnh minh họa */}
      <p className='text-gray-600 mt-4 text-center'>
        Don't worry! It happens. Please enter the email associated with your account.
      </p>

      <form onSubmit={handleSubmit} className='flex flex-col gap-4 mx-auto w-full max-w-sm text-left mt-8'>
        <label htmlFor="email" className='block text-sm font-medium text-gray-700'>
          Email:
          <input 
            type='email' 
            id='email'
            placeholder='Enter your email'
            className='mt-1 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:border-pink-500 focus:ring-pink-500' 
          />
        </label>
        
        <button 
          type="submit" 
          className='w-full p-3 rounded-lg bg-pink-600 text-white font-semibold shadow-md mt-6 
                     hover:bg-pink-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50'>
          Submit
        </button>
      </form>
    </div>
  )
}

export default ForgotPasswordEmail
