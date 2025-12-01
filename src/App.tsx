import { useLocation, useRoutes } from "react-router-dom"
import Home from "./pages/Home"
import Category from "./pages/Category"
import ClientLayout from "./layouts/client/ClientLayout"
import AdminLayout from "./layouts/admin/AdminLayout"
import Dashboard from "./pages/admin/Dashboard"
import ListProduct from "./pages/admin/ListProduct"
import AddProduct from "./pages/admin/AddProduct"
import Cart from "./pages/Cart"
import DetailPage from "./pages/DetailPage"
import ClientProduct from "./pages/ClientProduct"
import EditProduct from "./pages/admin/EditProduct"
import NotFound from "./pages/404"
import { useEffect, useState } from "react"
import { Splash } from "./layouts/Splash"
import { Login } from "./pages/Auth.uesr.tsx/Login"
import { Register } from "./pages/Auth.uesr.tsx/Register"
import { Welcome } from "./pages/Auth.uesr.tsx/Welcome"


function App() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    // chỉ show splash khi reload trên trang Home
    if (location.pathname === "/" && !sessionStorage.getItem("homeSplashShown")) {
      setShowSplash(true);
      sessionStorage.setItem("homeSplashShown", "true");

      const timer = setTimeout(() => setShowSplash(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  if (showSplash) return <Splash />;

  const router = useRoutes([
    {path:'/',Component:ClientLayout,children:[
      {path:'',Component:Home},
      {path:'list',Component:ClientProduct},
      {path:'detail/:id',Component:DetailPage},
      {path:'category',Component:Category},
      {path:'cart',Component:Cart},
      {path:'welcome',Component:Welcome,},
      {path:'login',Component:Login},
      {path:'register',Component:Register},
   
      
    ]},
    {path:'/admin',Component:AdminLayout,children:[
      {path:'',Component:Dashboard},
      {path:'products',Component:ListProduct},
      {path:'products/add',Component:AddProduct},
      {path:'products/:id',Component:EditProduct},
    ]},
    { path: "*", Component: NotFound }
  ]) 
  return router
}

export default App

