import React from 'react'

export const RegisterForm = () => {
  return (
    <div className='max-w-7xl m-auto p-4 md:px-60 py-14 text-center'>
        <div className='p-5'>
            <h1 className='text-4xl font-extrabold p-2'>Register</h1>
            <div className='py-6'>
              <form action="" className='flex flex-col gap-4 py-6 mx-auto w-full md:w-1/2 max-w-sm'>
                <label className='text-left w-full'>Email:
                  <input type='email' id='email'  className='mt-1 w-full p-3 border border-gray-200 rounded-2xl transition duration-150 hover:border-blue-500'/>
                </label>
                <label className='text-left w-full'>Password:
                  <input type='password' id='password'  className='mt-1 w-full p-3 border border-gray-200 rounded-2xl transition duration-150 hover:border-blue-500'/>
                </label>
                <div className='flex justify-between items-center text-sm w-full'>
                  <label className='flex items-center space-x-2 cursor-pointer'>
                    <input type="checkbox" className='form-checkbox h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500' /> 
                    <span>I agree to
                      <a href="" className='text-fuchsia-500'> Tem of Service </a> and 
                      <a href="" className='text-fuchsia-500'> Privacy Policy </a>
                    </span>
                  </label>
                </div>
                <button className='w-full p-3 rounded-2xl bg-pink-600 text-white font-semibold shadow-md mt-4 
                         hover:bg-pink-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50'>Register</button>
              </form>            
            </div>
            <div className='mb-8 text-sm'>Already have an account? <a href="/register" className='text-fuchsia-500 hover:underline font-semibold'>Login</a></div>        
        </div>
    </div>
  )
}
