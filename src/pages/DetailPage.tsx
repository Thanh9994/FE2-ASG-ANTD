import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import type { IProduct } from '../types/interface'
import { message } from 'antd'

const DetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const queryClient = useQueryClient();
  const navigate = useNavigate()
  const { data: product, isLoading } = useQuery<IProduct>({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products/${id}`)
      return data
    },
    enabled: !!id,
    refetchOnWindowFocus: false,    
  })

  const addToCart = useMutation({
    mutationFn: async (newItem: IProduct) => {
        const {data: cart} = await axios.get('http://localhost:3000/cart');

        const quanlity = cart.find((p: IProduct) => p.id === newItem.id);

        if(quanlity) {
            return await axios.patch(`http://localhost:3000/cart/${newItem.id}`, {
                quantity: quanlity.quantity + 1
            })
        }

        return await axios.post('http://localhost:3000/cart',{
            ...newItem,
            quantity: 1
        })
    }, onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["AllCart"]})
        message.success('Đã thêm vào giỏ hàng!')
    }
  })

  const allProducts = queryClient.getQueryData<IProduct[]>(["AllProduct"]) || []

  if (isLoading) return <div>Loading...</div>
  if (!product) return <div>Product not found  </div>

  return (
    <div>
      <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-sm text-gray-500 mb-6">
                    <a href="/" className="hover:underline">Home</a> &gt; 
                    <a href="#" className="hover:underline">Shop</a> &gt; 
                    <a href="#" className="hover:underline">Men</a> &gt; 
                    <span className="font-semibold text-gray-800">{product.name}</span>
                </div>
                
                <div className="flex flex-col lg:flex-row gap-10">

                    <div className="lg:w-2/5 flex gap-4">
                        <div className="flex flex-col space-y-4">
                            <img className="w-20 h-24 object-cover rounded border-2 border-gray-200 cursor-pointer hover:border-black transition" src="/images/T-1.png" alt="Thumbnail 1"/>
                            <img className="w-20 h-24 object-cover rounded border-2 border-gray-200 cursor-pointer hover:border-black transition" src="/images/t-2.png" alt="Thumbnail 2"/>
                            <img className="w-20 h-24 object-cover rounded border-2 border-gray-200 cursor-pointer hover:border-black transition" src="/images/t-3.png" alt="Thumbnail 3"/>
                        </div>
                        
                        <div className="flex-1">
                            <img className="w-full h-auto object-cover rounded" src={product.image} alt={product.name}/>
                        </div>
                    </div>

                    <div className="lg:w-3/5">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">{product.name}</h1>
                        
                        <div className="flex items-center mb-6">
                            <span className="text-yellow-500 mr-2">★★★★☆</span>
                            <span className="text-sm font-semibold">4.5/5</span>
                        </div>

                        <div className="flex items-center mb-6 border-b border-gray-200 pb-6">
                            <span className="text-3xl font-bold text-gray-900 mr-3">{product.price.toLocaleString()}₫</span>
                            <span className="text-xl line-through text-gray-400 mr-4">{product.oldprice.toLocaleString()}₫</span>
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">-40%</span>
                        </div>

                        <p className="text-gray-600 mb-6 border-b border-gray-200 pb-6">
                            This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.
                        </p>

                        <div className="mb-6 border-b border-gray-200 pb-6">
                            <p className="text-sm font-semibold mb-2">Select Colors</p>
                            <div className="flex space-x-3">
                                <div className="w-8 h-8 rounded-full border-2 border-black p-0.5 cursor-pointer">
                                    <div className="w-full h-full rounded-full bg-green-800"></div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black transition">
                                    <div className="w-full h-full rounded-full bg-red-800"></div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-gray-300 p-0.5 cursor-pointer hover:border-black transition">
                                    <div className="w-full h-full rounded-full bg-blue-900"></div>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <p className="text-sm font-semibold mb-3">Choose Size</p>
                            <div className="flex space-x-3">
                                <button className="px-5 py-2 border border-gray-300 rounded hover:border-black transition">Small</button>
                                <button className="px-5 py-2 border border-gray-300 rounded hover:border-black transition">Medium</button>
                                <button className="px-5 py-2 border border-black bg-black text-white rounded shadow">Large</button>
                                <button className="px-5 py-2 border border-gray-300 rounded hover:border-black transition">X-Large</button>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center border border-gray-300 rounded">
                                <button className="px-4 py-2 text-xl text-gray-600 hover:bg-gray-100 rounded-l">-</button>
                                <span className="px-3 text-lg font-semibold">1</span>
                                <button className="px-4 py-2 text-xl text-gray-600 hover:bg-gray-100 rounded-r">+</button>
                            </div>
                            
                            <button className="flex-1 bg-black text-white py-3 rounded font-semibold hover:bg-gray-800 transition duration-300 text-lg" onClick={() => addToCart.mutate(product)}>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <div className="max-w-7xl mx-auto my-14">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-10">
                {allProducts?.slice(0, 4).map(products => (
                    <div key={products.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition" onClick={() => navigate(`/detail/${products.id}`)}>
                    <img src={products.image} className="w-full h-70 object-cover rounded mb-4" />
                    <h3 className="text-lg font-semibold mb-2 text-center">{products.name}</h3>
                    <div className="text-yellow-500 text-xs my-1">★★★★☆ (4.5/5)</div>
                    <div className="flex items-center text-lg font-bold my-2">
                        <span className="mr-2">{products.price.toLocaleString()}₫</span>
                        {products.oldprice && (
                        <span className="text-xs line-through text-red-400">
                            {products.oldprice?.toLocaleString()}₫
                        </span>
                        )}
                        <span className="text-xs text-red-500 ml-1">-20%</span>
                    </div>
                    </div>
                ))}
            </div>
        </div>
        {/* <div className="max-w-7xl mx-auto mt-6">
            <h1 className="text-center text-4xl font-bold my-15">Danh sách sản phẩm</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 my-14 ">
                @for (product of allproducts | slice: 0:4; track product.id) {
                    <app-productitem [product]= "product" />
                }
            </div>
        </div> */}
    </div>
  )
}

export default DetailPage
