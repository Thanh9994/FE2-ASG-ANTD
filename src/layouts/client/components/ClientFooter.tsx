

const ClientFooter = () => {
  return (
    <div>
      <footer className="bg-gray-200 py-10">
          <div className="max-w-7xl mx-auto px-4">
              <div className=" bg-black text-white md:p-12 rounded-lg mb-16 shadow-xl flex flex-col md:flex-row items-center justify-between">
                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6 md:mb-0 max-w-md">
                      STAY UP TO DATE ABOUT <br /> OUR LATEST OFFERS
                  </h2>
                  <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                      <input 
                          type="email" 
                          placeholder="Enter your email address" 
                          className="px-4 py-3 rounded-md text-gray-800 focus:outline-none w-full sm:w-64"
                      />
                      <button className="bg-white text-black font-semibold py-3 px-6 rounded-md hover:bg-gray-100 transition duration-150 ease-in-out w-full sm:w-auto">
                          Subscribe to Newsletter
                      </button>
                  </div>
              </div>
          </div>
          
          <div className="mx-auto px-4 max-w-7xl">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-gray-700">
                  
                  <div className="col-span-2 md:col-span-1">
                      <h3 className="text-2xl font-black text-black mb-4">SHOP.CO</h3>
                      <p className="text-sm mb-4">
                          We have clothes that suits your style and which you're proud to wear. From women to men.
                      </p>
                      <div className="flex space-x-4">
                          <a href="#" className="text-black hover:text-gray-500 transition"><i className="fab fa-twitter"></i></a>
                          <a href="#" className="text-black hover:text-gray-500 transition"><i className="fab fa-facebook-f"></i></a>
                          <a href="#" className="text-black hover:text-gray-500 transition"><i className="fab fa-instagram"></i></a>
                          <a href="#" className="text-black hover:text-gray-500 transition"><i className="fab fa-github"></i></a>
                      </div>
                  </div>

                  <div>
                      <h4 className="text-lg font-semibold text-black mb-4">COMPANY</h4>
                      <ul className="space-y-3 text-sm">
                          <li><a href="#" className="hover:text-black">About</a></li>
                          <li><a href="#" className="hover:text-black">Features</a></li>
                          <li><a href="#" className="hover:text-black">Works</a></li>
                          <li><a href="#" className="hover:text-black">Career</a></li>
                      </ul>
                  </div>

                  <div>
                      <h4 className="text-lg font-semibold text-black mb-4">HELP</h4>
                      <ul className="space-y-3 text-sm">
                          <li><a href="#" className="hover:text-black">Customer Support</a></li>
                          <li><a href="#" className="hover:text-black">Delivery Details</a></li>
                          <li><a href="#" className="hover:text-black">Terms & Conditions</a></li>
                          <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
                      </ul>
                  </div>

                  <div>
                      <h4 className="text-lg font-semibold text-black mb-4">FAQ</h4>
                      <ul className="space-y-3 text-sm">
                          <li><a href="#" className="hover:text-black">Account</a></li>
                          <li><a href="#" className="hover:text-black">Manage Deliveries</a></li>
                          <li><a href="#" className="hover:text-black">Orders</a></li>
                          <li><a href="#" className="hover:text-black">Payments</a></li>
                      </ul>
                  </div>

                  <div>
                      <h4 className="text-lg font-semibold text-black mb-4">RESOURCES</h4>
                      <ul className="space-y-3 text-sm">
                          <li><a href="#" className="hover:text-black">Free eBooks</a></li>
                          <li><a href="#" className="hover:text-black">Development Tutorial</a></li>
                          <li><a href="#" className="hover:text-black">How to - Blog</a></li>
                          <li><a href="#" className="hover:text-black">Youtube Playlist</a></li>
                      </ul>
                  </div>
              </div>

              <hr className="border-gray-300 my-8" />

              <div className="flex flex-col md:flex-row justify-between items-center text-gray-700 text-sm pb-4">
                  <p>Shop.co © 2000-2023. All Rights Reserved</p>
                  
                  <div className="flex space-x-2 mt-4 md:mt-0">
                      <span className="bg-white px-2 py-1 rounded shadow text-xs">VISA</span>
                      <span className="bg-white px-2 py-1 rounded shadow text-xs">MasterCard</span>
                      <span className="bg-white px-2 py-1 rounded shadow text-xs">PayPal</span>
                      <span className="bg-white px-2 py-1 rounded shadow text-xs">Apple Pay</span>
                      <span className="bg-white px-2 py-1 rounded shadow text-xs">G Pay</span>
                  </div>
              </div>
          </div>
      </footer>
    </div>
  )
}

export default ClientFooter