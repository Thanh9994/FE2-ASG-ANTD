import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import type { IProduct } from '../types/interface'
import Slider from './Slider'
import Category from './Category'
import Browser from './Browser'
import { FloatButton } from 'antd'



const Home = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate()
  const {data,isLoading,isError} = useQuery<IProduct[]>({
    queryKey: ["AllProduct"],
    queryFn: async ()=>{
      const {data} = await axios.get("http://localhost:3000/products")
      return data
    },
    // initialData: () => queryClient.getQueryData<IProduct[]>(["AllProduct"]),
    refetchOnWindowFocus: false,
    // staleTime: 24 * 60 * 1000,
  })

  
  if (isLoading) return <>Loading</>
  if (isError) return <>Lỗi......</>
  return (
    <div>
      <Slider />
      <Category/>
      <div className="max-w-7xl mx-auto mt-6">
        <h1 className="text-center text-6xl font-medium my-[60px]">NEW ARRIVALS</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5" >
          {data&&data.slice(0,4).map(item=>(
            <div key={item.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition cursor-pointer" onClick={() => navigate(`/detail/${item.id}`)}>          
              <img src={item.image} className="w-full h-70 object-cover rounded mb-4"/>
              <h3 className="text-lg font-semibold mb-2 text-center">{item.name}</h3>
              <div className="text-yellow-500 text-xs my-1">★★★★☆ (4.5/5)</div>
              <div className="flex items-center text-lg font-bold my-2">
                  <span className="mr-2">{item.price.toLocaleString()}₫</span>
                  {item.oldprice && <span className="text-xs line-through text-red-400">{item.oldprice.toLocaleString()}₫</span>}
                  <span className="text-xs text-red-500 ml-1">-20%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16 mb-10 m-auto ">
          {/* <a href="/list" className="rounded-3xl border border-b-gray-400 px-8 py-3 font-light hover:bg-gray-100 transition duration-150">  */}
          <a href="/list" className='btn-53 px-8 py-3'>
          <div className="original">View All</div>
          <div className="letters">
            <span>V</span>
            <span>i</span>
            <span>e</span>
            <span>w</span>
            <span>A</span>
            <span>l</span>
            <span>l</span>
          </div>
          </a>
        </div>
        <h1 className="text-center text-6xl font-bold my-15">TOP SELLING</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {data&&[...data].sort((a, b) => Number(a.price) - Number(b.price)).map((item)=>(
            <div key={item.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition" onClick={() => navigate(`/detail/${item.id}`)}>          
              <img src={item.image} className="w-full h-70 aspect-4/3 object-cover rounded mb-4"/>
              <h3 className="text-lg font-semibold mb-2 text-center">{item.name}</h3>
              <div className="text-yellow-500 text-xs my-1">★★★★☆ (4.5/5)</div>
              <div className="flex items-center text-lg font-bold my-2">
                  <span className="mr-2">{item.price.toLocaleString()}₫</span>
                  {item.oldprice && <span className="text-xs line-through text-red-400">{item.oldprice.toLocaleString()}₫</span>}
                  <span className="text-xs text-red-500 ml-1">-20%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16 mb-10 m-auto ">
          {/* <a href="/list" className="rounded-3xl border border-b-gray-400 px-8 py-3 font-light hover:bg-gray-100 transition duration-150">  */}
          <a href="/list" className='btn-53 px-8 py-3 border-gray-500'>
          <div className="original">View All</div>
          <div className="letters">
            <span>V</span>
            <span>i</span>
            <span>e</span>
            <span>w</span>
            <span>A</span>
            <span>l</span>
            <span>l</span>
          </div>
          </a>
        </div>
      </div>
      
      <Browser/>
      <div className='max-w-7xl m-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 my-10'>
        {data && data.slice(0, 5).map(item => (
          <div
            key={item.id}
            className="card relative cursor-pointer w-full aspect-[4/5]"
            onClick={() => navigate(`/detail/${item.id}`)}
          >
            <div className="bg"></div>
            <div className="blob"></div>

            {/* Nội dung sản phẩm */}
            <div className="relative z-10 flex flex-col items-center justify-center p-4 w-full h-full">
              <img
                src={item.image}
                className="w-full h-full aspect-4/3 object-cover rounded mb-2"
                alt={item.name}
              />
              <h3 className="text-sm font-semibold text-center truncate">{item.name}</h3>
              <div className="text-yellow-500 text-xs my-1">★★★★☆ (4.5/5)</div>
              <div className="text-sm font-bold mt-1">
                <span>{item.price.toLocaleString()}₫</span>
                {item.oldprice && (
                  <span className="line-through text-red-400 ml-1">{item.oldprice.toLocaleString()}₫</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <FloatButton.BackTop />
    </div>    
  )
}

export default Home