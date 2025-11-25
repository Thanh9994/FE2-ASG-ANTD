import { useRoutes } from "react-router-dom"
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

function App() {
  const router = useRoutes([
    {path:'/',Component:ClientLayout,children:[
      {path:'',Component:Home},
      {path:'list',Component:ClientProduct},
      {path:'detail/:id',Component:DetailPage},
      {path:'category',Component:Category},
      {path:'cart',Component:Cart}
    ]},
    {path:'/admin',Component:AdminLayout,children:[
      {path:'',Component:Dashboard},
      {path:'products',Component:ListProduct},
      {path:'products/add',Component:AddProduct},
      {path:'products/:id',Component:EditProduct},
    ]}
  ]) 
  return router
}

export default App
