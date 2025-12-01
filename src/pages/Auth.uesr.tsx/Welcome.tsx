
import { Outlet } from 'react-router-dom'

export const Welcome = () => {
  return (
    <div className='m-auto py-12 md:w-screen'>
        {/* <div className='max-w-7xl m-auto pb-4 px-4'>
            <button className='font-normal text-lg'>Back </button>
        </div> */}
        <Outlet /> 
    </div>
  )
}
