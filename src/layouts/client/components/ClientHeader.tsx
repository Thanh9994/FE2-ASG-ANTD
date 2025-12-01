

// const ClientHeader = () => {
//   return (
//     <header>
//         <div className='topbar bg-black text-white text-center py-2'>
//             <div className='max-w-7xl mx-auto relative '>
//             <span>Sign up and get 20% off to your first order. <a className='font-bold underline' href='#'>Sign Up Now</a></span>
//             <button className='absolute top-0 right-0'>X</button>
//             </div>
//         </div>
//         <div className='menubar shadow-sm sm:px-6 lg:px-8'>
//             <div className='max-w-7xl mx-auto relative grid grid-cols-[10%_30%_60%] items-center'>
//             <div className='logo'><a href="/"><strong>WD20204</strong></a></div>
//             <nav>
//                 <ul className='flex [&_a]:py-5 [&_a]:block [&_a]:px-4'>
//                     <li><a href='/list'>Shop</a></li>
//                     <li><a href='/sale'>On Sale</a></li>
//                     <li><a href='/new-arrivals'>New Arrivals</a></li>
//                     <li><a href='/brand'>Brand</a></li>
//                 </ul>
//             </nav>
//             <div className='gap-10 right-header flex justify-between items-center'>
//                 <form className='w-full relative'>
//                     <input className='w-full border-0 rounded-[100px] bg-[#F0F0F0] pl-10 py-2 pr-3 outline-0' placeholder='Search for products...' type='text'/>
//                     <button className='absolute top-0 left-0 h-full w-10 flex justify-center items-center'><img src="/images/searchicon.svg" alt="Search"/></button>
//                 </form>
//                 <div className='info flex gap-5'>
//                     <div className='cart'>
//                         <a href='/cart'><img src="/images/cart.svg" alt="Cart"/></a>
//                     </div>
//                     <div className='user'>
//                         <img src="/images/user.svg" alt="User"/>
//                     </div>
//                 </div>
//             </div>
//             </div>
//         </div>
//     </header>
//   )
// }

// export default ClientHeader

import React, { useState } from 'react';

// Sử dụng SVG Icon thay thế cho ảnh tĩnh
const SearchIcon = () => (
    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const CartIcon = () => (
    <svg className="w-6 h-6 text-gray-900 hover:text-indigo-600 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const UserIcon = () => (
    <svg className="w-6 h-6 text-gray-900 hover:text-indigo-600 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const MenuIcon = () => (
    <svg className="w-7 h-7 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

// Icon Close (từ SVG bạn cung cấp, đã được tinh gọn)
const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fillRule="nonzero" viewBox="0 0 20 20">
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586l-1.293-1.293z" clipRule="evenodd" fillRule="evenodd"></path>
    </svg>
);


const ClientHeader = () => {
    const [isTopBarVisible, setIsTopBarVisible] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Dữ liệu menu
    const menuItems = [
        { name: 'Shop', href: '/list' },
        { name: 'On Sale', href: '/sale' },
        { name: 'New Arrivals', href: '/new-arrivals' },
        { name: 'Brand', href: '/brand' },
    ];

    return (
        <header className="font-sans">
            {/* TOP BAR */}
            {isTopBarVisible && (
                <div className='topbar bg-black text-white text-center text-sm py-2 px-4'>
                    <div className='max-w-7xl mx-auto relative flex justify-center items-center'>
                        <span className='text-xs sm:text-sm'>
                            Sign up and get 20% off to your first order. 
                            <a className='font-bold underline ml-1' href='#'>Sign Up Now</a>
                        </span>
                        {/* Nút đóng được căn chỉnh tốt hơn */}
                        <button 
                            className='absolute top-1/2 right-0 transform -translate-y-1/2 p-1 text-gray-400 hover:text-white transition'
                            onClick={() => setIsTopBarVisible(false)}
                            aria-label="Close promotion banner"
                        >
                            <CloseIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            )}

            {/* MAIN NAVIGATION BAR */}
            <div className='menubar shadow-md bg-white'>
                <div className='max-w-7xl mx-auto h-20 flex justify-between items-center px-4 sm:px-6 lg:px-8'>
                    
                    {/* 1. Logo và Hamburger Menu (Chỉ hiển thị trên Mobile/Tablet) */}
                    <div className='flex items-center gap-4'>
                        {/* Hamburger Icon chỉ hiển thị trên màn hình nhỏ */}
                        <button 
                            className='md:hidden p-1 rounded-md hover:bg-gray-100 transition'
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle main menu"
                        >
                            <MenuIcon />
                        </button>

                        {/* Logo */}
                        <div className='logo text-2xl font-extrabold tracking-tight'>
                            <a href="/">WD20204</a>
                        </div>
                    </div>

                    {/* 2. NAVIGATION LINKS (Ẩn trên Mobile, hiện từ md+) */}
                    <nav className='hidden md:block'>
                        <ul className='flex space-x-2 lg:space-x-8 text-sm lg:text-base'>
                            {menuItems.map(item => (
                                <li key={item.name}>
                                    <a 
                                        href={item.href} 
                                        className='py-5 px-3 block text-gray-700 hover:text-indigo-600 font-medium transition duration-150'
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* 3. SEARCH & ICONS */}
                    <div className='right-header flex items-center gap-4'>
                        
                        {/* Thanh tìm kiếm (Ẩn trên Mobile, hiện từ md+) */}
                        <form className='hidden md:block w-40 lg:w-96 relative'>
                            <input 
                                className='w-full border border-gray-200 rounded-full bg-gray-100 pl-10 py-2 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition' 
                                placeholder='Search for products...' 
                                type='text'
                            />
                            <button className='absolute top-1/2 left-0 transform -translate-y-1/2 h-full w-10 flex justify-center items-center p-2' aria-label="Search submit">
                                <SearchIcon />
                            </button>
                        </form>
                        
                        {/* Icons */}
                        <div className='info flex gap-3 sm:gap-5'>
                            <a href='/cart' className='p-1' aria-label="Shopping Cart">
                                <CartIcon />
                            </a>
                            <div className='p-1'>
                                <a href='/auth/welcome'  aria-label="User">
                                <UserIcon />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MOBILE MENU DROPDOWN (Chỉ hiển thị trên Mobile/Tablet) */}
            {isMobileMenuOpen && (
                <div className='md:hidden bg-white shadow-lg border-t'>
                    <ul className='py-2'>
                        {/* Thanh tìm kiếm cho Mobile */}
                        <li className="px-4 py-2">
                            <form className='w-full relative'>
                                <input 
                                    className='w-full border border-gray-300 rounded-full bg-gray-100 pl-10 py-2 pr-4 text-sm outline-none' 
                                    placeholder='Search for products...' 
                                    type='text'
                                />
                                <button className='absolute top-1/2 left-0 transform -translate-y-1/2 h-full w-10 flex justify-center items-center p-2' aria-label="Search submit">
                                    <SearchIcon />
                                </button>
                            </form>
                        </li>
                        {/* Các Link Menu */}
                        {menuItems.map(item => (
                            <li key={item.name} className='border-b last:border-b-0'>
                                <a 
                                    href={item.href} 
                                    className='py-3 px-6 block text-gray-700 hover:bg-gray-50 transition'
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    )
}

export default ClientHeader

// import React, { useState, FC } from 'react';
// // Import các thành phần Ant Design cần thiết
// import { Layout, Menu, Input, Space, Button, Drawer } from 'antd';
// import { 
//     SearchOutlined, 
//     ShoppingCartOutlined, 
//     UserOutlined, 
//     MenuOutlined, 
//     CloseOutlined 
// } from '@ant-design/icons';
// // Lưu ý: Cần đảm bảo Ant Design và các Icon đã được cài đặt trong dự án (ví dụ: npm install antd @ant-design/icons)

// const { Header } = Layout;

// // Dữ liệu menu
// const menuItems = [
//     { key: 'shop', label: 'Shop', href: '/list' },
//     { key: 'sale', label: 'On Sale', href: '/sale' },
//     { key: 'new', label: 'New Arrivals', href: '/new-arrivals' },
//     { key: 'brand', label: 'Brand', href: '/brand' },
// ];

// const ClientHeaderAntd: FC = () => {
//     // Top Bar State
//     const [isTopBarVisible, setIsTopBarVisible] = useState<boolean>(true);
//     // Mobile Menu State
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
    
//     // Antd Menu items cần định dạng
//     const antdMenuItems = menuItems.map(item => ({
//         key: item.key,
//         label: (
//             <a href={item.href} className="text-gray-700 hover:!text-indigo-600 font-medium transition duration-150">
//                 {item.label}
//             </a>
//         )
//     }));
    
//     return (
//         <header className="font-sans">
//             {/* TOP BAR - Vẫn dùng Tailwind cho kiểu dáng đơn giản, tối ưu cho responsive */}
//             {isTopBarVisible && (
//                 <div className='bg-black text-white text-center text-sm py-2 relative'>
//                     <div className='max-w-7xl mx-auto flex justify-center items-center px-4'>
//                         <span className='text-xs sm:text-sm'>
//                             Sign up and get 20% off to your first order. 
//                             <a className='font-bold underline ml-1' href='#'>Sign Up Now</a>
//                         </span>
//                         {/* Thay thế nút đóng bằng Antd Button với Icon */}
//                         <Button 
//                             type="text" 
//                             icon={<CloseOutlined />} 
//                             className='absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-white'
//                             onClick={() => setIsTopBarVisible(false)}
//                             aria-label="Close promotion banner"
//                         />
//                     </div>
//                 </div>
//             )}

//             {/* MAIN NAVIGATION BAR - Kết hợp Antd và Tailwind cho Layout ngoài */}
//             <div className='shadow-md bg-white'>
//                 <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20'>
                    
//                     {/* 1. Logo */}
//                     <div className='text-2xl font-extrabold tracking-tight min-w-[120px]'>
//                         <a href="/">WD20204</a>
//                     </div>

//                     {/* 2. Menu chính (Ẩn trên Mobile, hiện từ md+) */}
//                     <nav className='hidden md:block flex-grow mx-8'>
//                         {/* Sử dụng Menu component của Antd */}
//                         <Menu 
//                             mode="horizontal" 
//                             defaultSelectedKeys={['shop']}
//                             items={antdMenuItems}
//                             // Tinh chỉnh styling Antd Menu để hòa hợp với Header
//                             style={{ borderBottom: 'none', lineHeight: '64px', backgroundColor: 'transparent' }} 
//                             className="bg-white"
//                         />
//                     </nav>

//                     {/* 3. SEARCH & ICONS */}
//                     {/* Sử dụng Antd Space để tạo khoảng cách giữa các phần tử */}
//                     <Space size="middle" className='flex-shrink-0'>
                        
//                         {/* Thanh tìm kiếm (Hiện từ md+, rộng hơn trên lg) */}
//                         {/* ĐÃ CẬP NHẬT: Chiều rộng w-72 (md) và lg:w-1/3 (lg) */}
//                         <div className='hidden md:block w-72 lg:w-1/3'> 
//                             {/* Sử dụng Antd Input thường vì Input.Search khó tùy chỉnh style */}
//                             <Input 
//                                 placeholder='Search for products...' 
//                                 prefix={<SearchOutlined style={{ color: 'rgba(0,0,0,.45)' }} />} // Icon Antd
//                                 // Styling để có dạng hình viên thuốc
//                                 style={{ borderRadius: 999, height: 40, backgroundColor: '#F0F0F0', border: 'none' }} 
//                             />
//                         </div>
                        
//                         {/* Icons - Dùng Antd Button/Icon */}
//                         <Space size="large" className="text-xl">
//                             <Button 
//                                 type="text" 
//                                 href="/cart" 
//                                 icon={<ShoppingCartOutlined className='text-gray-900 hover:text-indigo-600 transition' />} 
//                                 aria-label="Shopping Cart" 
//                             />
//                             <Button 
//                                 type="text" 
//                                 icon={<UserOutlined className='text-gray-900 hover:text-indigo-600 transition' />} 
//                                 aria-label="User Account" 
//                             />
//                         </Space>

//                         {/* Hamburger Menu (Chỉ hiển thị trên Mobile) */}
//                         <Button 
//                             type="text" 
//                             icon={<MenuOutlined />} 
//                             onClick={() => setIsMobileMenuOpen(true)}
//                             className="md:hidden text-xl p-0"
//                             aria-label="Open mobile menu"
//                         />
//                     </Space>
//                 </div>
//             </div>

//             {/* MOBILE MENU (Antd Drawer) - Rất dễ dàng và mạnh mẽ */}
//             <Drawer
//                 title="Navigation"
//                 placement="right"
//                 closable={true}
//                 onClose={() => setIsMobileMenuOpen(false)}
//                 open={isMobileMenuOpen}
//                 key="mobile-menu-drawer"
//                 width={250}
//             >
//                 {/* Thanh tìm kiếm cho Mobile */}
//                 <Input.Search 
//                     placeholder="Search for products..."
//                     enterButton={<SearchOutlined />}
//                     size="large"
//                     style={{ marginBottom: 20 }}
//                 />
                
//                 {/* Menu cho Mobile (dùng chế độ vertical) */}
//                 <Menu
//                     mode="vertical"
//                     items={menuItems.map(item => ({
//                         key: item.key,
//                         label: <a href={item.href}>{item.label}</a>
//                     }))}
//                 />
//             </Drawer>
//         </header>
//     );
// }

// export default ClientHeaderAntd;