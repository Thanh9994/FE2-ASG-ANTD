const Cart = () => {
  return (
    <div>
        <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Breadcrumb */}
                <div className="text-sm text-gray-500 mb-8">
                    <a href="#" className="hover:underline">Home</a> &gt; Cart
                </div>
                
                {/* Tiêu đề */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-10 sm:mb-16">YOUR CART</h1>

                {/* BỐ CỤC CHÍNH: Flex Dọc trên Mobile, Ngang trên Website */}
                <div className="flex flex-col lg:flex-row gap-10">
                    
                    {/* KHỐI 1: DANH SÁCH SẢN PHẨM */}
                    <div className="lg:w-2/3 space-y-6">
                        
                        {/* SẢN PHẨM 1: Tối ưu Responsive */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4">
                            {/* Thông tin sản phẩm */}
                            <div className="flex items-start sm:items-center gap-4">
                                <img className="w-20 h-20 object-cover rounded" src="/images/Gradient.png" alt="Gradient Graphic T-shirt"/>
                                <div>
                                    <p className="font-semibold text-lg">Gradient Graphic T-shirt</p>
                                    <p className="text-sm text-gray-500">Size: Large, Color: White</p>
                                    <p className="font-bold text-base mt-1">$145</p>
                                </div>
                            </div>
                            
                            {/* Số lượng & Xóa (Xếp xuống dòng trên Mobile) */}
                            <div className="flex items-center justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-4">
                                <div className="flex items-center border rounded-full">
                                    <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-full">-</button>
                                    <span className="px-3 text-sm">1</span>
                                    <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-full">+</button>
                                </div>
                                <button className="text-red-500 hover:text-red-700">
                                    <svg className="w-7 h-7" fillRule="nonzero" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586l-1.293-1.293z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                                </button>
                            </div>
                        </div>

                        {/* SẢN PHẨM 2 */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4">
                            <div className="flex items-start sm:items-center gap-4">
                                <img className="w-20 h-20 object-cover rounded" src="/images/Checkered.png" alt="Checkered Shirt"/>
                                <div>
                                    <p className="font-semibold text-lg">Checkered Shirt</p>
                                    <p className="text-sm text-gray-500">Size: Medium, Color: Red</p>
                                    <p className="font-bold text-base mt-1">$180</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-4">
                                <div className="flex items-center border rounded-full">
                                    <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-full">-</button>
                                    <span className="px-3 text-sm">1</span>
                                    <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-full">+</button>
                                </div>
                                <button className="text-red-500 hover:text-red-700">
                                    <svg className="w-7 h-7" fillRule="nonzero" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586l-1.293-1.293z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                                </button>
                            </div>
                        </div>

                        {/* SẢN PHẨM 3 */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4">
                            <div className="flex items-start sm:items-center gap-4">
                                <img className="w-20 h-20 object-cover rounded" src="/images/Skinny.png" alt="Skinny Fit Jeans"/>
                                <div>
                                    <p className="font-semibold text-lg">Skinny Fit Jeans</p>
                                    <p className="text-sm text-gray-500">Size: Large, Color: Blue</p>
                                    <p className="font-bold text-base mt-1">$240</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-4">
                                <div className="flex items-center border rounded-full">
                                    <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-full">-</button>
                                    <span className="px-3 text-sm">1</span>
                                    <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-full">+</button>
                                </div>
                                <button className="text-red-500 hover:text-red-700">
                                    <svg className="w-7 h-7" fillRule="nonzero" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586l-1.293-1.293z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                                </button>
                            </div>
                        </div>
                        
                        </div>

                    {/* KHỐI 2: TÓM TẮT ĐƠN HÀNG (GIỮ NGUYÊN) */}
                    <div className="lg:w-1/3 p-6 border rounded-lg shadow-sm bg-gray-50">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-semibold text-gray-900">$565</span> </div>
                        
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Discount (-20%)</span>
                            <span className="font-semibold text-red-600">-$113</span>
                        </div>
                        
                        <div className="flex justify-between mb-4 border-b pb-4">
                            <span className="text-gray-600">Delivery Fee</span>
                            <span className="font-semibold text-gray-900">$15</span>
                        </div>
                        
                        <div className="flex justify-between mb-6">
                            <span className="text-xl font-bold">Total</span>
                            <span className="text-xl font-bold">$467</span> </div>
                        
                        <div className="flex mb-6">
                            <input type="text" placeholder="Add promo code" className="flex-1 border-r-0 border border-gray-300 rounded-l-md px-3 py-2 text-sm focus:ring-0 outline-none" />
                            <button className="bg-black text-white px-4 py-2 rounded-r-md font-semibold hover:bg-gray-800 transition duration-300 text-sm">Apply</button>
                        </div>

                        <button className="w-full bg-black text-white py-3 rounded-md font-semibold hover:bg-gray-800 transition duration-300 text-lg">
                            Go to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Cart