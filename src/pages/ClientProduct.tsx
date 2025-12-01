import type { IProduct } from '../types/interface'
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ClientProduct = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate()
    const { data, isLoading, isError } = useQuery<IProduct[]>({
        queryKey: ["AllProduct"],
        queryFn: async () => {
            const { data } = await axios.get("http://localhost:3000/products");
            return data;
        },
        refetchOnWindowFocus: false,
    });
    if (isLoading) return <>Loading</>
    if (isError) return <>Lỗi......</>
    return (
    <div>
      <section className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-sm text-gray-500 mb-8">
                <a href="#" className="hover:underline">Home</a> &gt; 
                <span className="font-semibold text-gray-800">Casual</span>
            </div>

            <div className="flex flex-col lg:flex-row gap-10">
                
                <div className="lg:w-1/5">
                    <h2 className="text-2xl font-bold mb-6">Filters</h2>
                    
                    <div className="border-b border-gray-200 pb-4 mb-4">
                        <h3 className="flex justify-between items-center font-semibold text-lg mb-3 cursor-pointer">
                            Category <span className="text-gray-500">&gt;</span>
                        </h3>
                        <ul className="space-y-2 text-gray-600 text-sm">
                            <li><a href="#" className="flex justify-between items-center hover:text-black">T-shirts <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Shorts <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Shirts <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Hoodie <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Jeans <span className="text-gray-400">&gt;</span></a></li>
                        </ul>
                    </div>

                    <div className="border-b border-gray-200 pb-4 mb-4">
                        <h3 className="flex justify-between items-center font-semibold text-lg mb-3 cursor-pointer">
                            Price <span className="text-gray-500">^</span>
                        </h3>
                        <input type="range" min="50" max="200" defaultValue="100" className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg" />
                        <div className="flex justify-between text-sm mt-2">
                            <span>0đ</span>
                            <span>200.000.000đ</span>
                        </div>
                    </div>

                    <div className="border-b border-gray-200 pb-4 mb-4">
                        <h3 className="flex justify-between items-center font-semibold text-lg mb-3 cursor-pointer">
                            Colors <span className="text-gray-500">^</span>
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            <div className="w-6 h-6 rounded-full border-2 border-black p-0.5 cursor-pointer">
                                <div className="w-full h-full rounded-full bg-blue-600"></div>
                            </div>
                            <div className="w-6 h-6 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black">
                                <div className="w-full h-full rounded-full bg-red-600"></div>
                            </div>
                            <div className="w-6 h-6 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black"><div className="w-full h-full rounded-full bg-yellow-400"></div></div>
                                <div className="w-6 h-6 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black"><div className="w-full h-full rounded-full bg-orange-600"></div></div>
                                <div className="w-6 h-6 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black"><div className="w-full h-full rounded-full bg-cyan-400"></div></div>
                                <div className="w-6 h-6 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black"><div className="w-full h-full rounded-full bg-purple-600"></div></div>
                                <div className="w-6 h-6 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black"><div className="w-full h-full rounded-full bg-gray-900"></div></div>
                        </div>
                    </div>

                    <div className="border-b border-gray-200 pb-4 mb-4">
                        <h3 className="flex justify-between items-center font-semibold text-lg mb-3 cursor-pointer">
                            Size <span className="text-gray-500">^</span>
                        </h3>
                        <div className="grid grid-cols-3 gap-2 text-sm">
                            <button className="py-2 border border-black bg-black text-white rounded">Large</button>
                            <button className="py-2 border border-gray-300 rounded hover:border-black">S</button>
                            <button className="py-2 border border-gray-300 rounded hover:border-black">M</button>
                            <button className="py-2 border border-gray-300 rounded hover:border-black">XL</button>
                            <button className="py-2 border border-gray-300 rounded hover:border-black">XXL</button>
                        </div>
                    </div>

                    <div className="pb-6 mb-6">
                        <h3 className="flex justify-between items-center font-semibold text-lg mb-3 cursor-pointer">
                            Dress Style <span className="text-gray-500">^</span>
                        </h3>
                        <ul className="space-y-2 text-gray-600 text-sm">
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Casual <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Formal <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Party <span className="text-gray-400">&gt;</span></a></li>
                            <li><a href="#" className="flex justify-between items-center hover:text-black">Gym <span className="text-gray-400">&gt;</span></a></li>
                        </ul>
                    </div>
                    
                    <button className="bg-black text-white w-full py-3 rounded-full font-semibold hover:bg-gray-800 transition">
                        Apply Filter
                    </button>

                </div>

                <div className="lg:w-4/5">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-4xl font-extrabold text-gray-900">Casual</h1>
                        <div className="flex items-center text-sm text-gray-600">
                            <span className="mr-4">Showing 1-10 of 100 Products</span>
                            <span className="mr-2">Sort by:</span>
                            <select className="border-0 p-1 rounded focus:ring-0 focus:border-gray-300">
                                <option>Most Popular</option>
                                <option>Newest</option>
                                <option>Price: Low to High</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 my-10 ">
                        {data&& data.map(p => (
                            <div key={p.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition" onClick={() => navigate(`/detail/${p.id}`)}>
                            <img src={p.image} className="w-full h-75 object-contain rounded mb-4" />
                            <h3 className="text-lg font-semibold mb-2 text-center">{p.name}</h3>
                            <div className="text-yellow-500 text-xs my-1">★★★★☆ (4.5/5)</div>
                            <div className="flex flex-col text-lg font-bold my-2 gap-1">
                                <span className="mr-2">{p.price.toLocaleString()}₫</span>
                                {p.oldprice && (
                                <span className="text-xs line-through text-red-400">
                                    {p.oldprice?.toLocaleString()}₫
                                </span>
                                )}
                                <span className="text-xs text-red-500 ml-1">-20%</span>
                            </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center items-center space-x-2 mt-10">
                        <button className="px-4 py-2 border rounded-lg text-gray-500 hover:bg-gray-100">Previous</button>
                        <button className="px-4 py-2 bg-black text-white rounded-lg">1</button>
                        <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">2</button>
                        <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">3</button>
                        <span className="px-2">...</span>
                        <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">10</button>
                        <button className="px-4 py-2 border rounded-lg text-gray-500 hover:bg-gray-100">Next</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </div>
  )
}

export default ClientProduct
