import React from 'react'

export const LoginSelection = () => {
  return (
  <div className='max-w-7xl m-auto p-4 md:px-60 py-14 text-center items-center'>
    <div className='p-4 items-center'>
      <h1 className='text-4xl font-extrabold p-4'>WD20204</h1>
      <h2 className='text-2xl font-medium'>Welcome To Account</h2>
      <img src="/images/illustration-cashier.png" alt="" className='m-auto p-3'/>
      <h2 className='text-2xl font-medium py-10'>Continue With</h2>
      <div className='flex flex-col gap-4 py-6'>
        <div className='m-auto w-full md:w-1/2 max-w-sm p-3 border border-gray-200 rounded-3xl hover:bg-gray-50 transition duration-150'><a href="" className='text-center'>Google</a></div>
        <div className='m-auto w-full md:w-1/2 max-w-sm p-3 border border-gray-200 rounded-3xl hover:bg-gray-50 transition duration-150'><a href="" className='text-center'>Email</a></div>
        <div className='m-auto w-full md:w-1/2 max-w-sm p-3 border border-gray-200 rounded-3xl hover:bg-gray-50 transition duration-150'><a href="/auth/forgot-password" className='text-center'>Your Acount</a></div>                
      </div>
      <div className='mb-8 text-sm'>Or login with <a href="/auth/login/phone" className='text-fuchsia-500'>Phone Number</a></div>
    </div>
  </div>
  )
}
