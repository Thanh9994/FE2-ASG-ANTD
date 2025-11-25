import { Button, Form, Input, InputNumber, message} from 'antd';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import type { IProduct } from '../../types/interface';


const EditProduct = () => {
    const {id} = useParams()
    const nav = useNavigate()
    const queryclient = useQueryClient()
     const { data: product, isLoading } = useQuery<IProduct>({
        queryKey: ['product', id],
        queryFn: async () => {
            const { data } = await axios.get(`http://localhost:3000/products/${id}`)
            return data
        },
    })

    const mutation = useMutation({
        mutationFn: async(productdata: IProduct)=>{
           const {data} = await axios.put(`http://localhost:3000/products/${id}`,productdata)
            return data
        },
        onSuccess:(Product)=>{
            // alert("Thêm mới thành công")
            message.success("sửa thành công thành công")
            queryclient.setQueryData(["AllProduct"],(products:any)=>{
               if (!products) return [];
                return products.map((item: any) =>
                item.id === Product.id ? Product : item
                );
            })
            nav('/admin/products')
        },  
        onError:()=>{
            message.error("sửa thất bại thất bại")
        }
    })
    const onFinish =(data:any)=>{
        // console.log(data); 
        mutation.mutate(data)       
    }

    if (isLoading) return <p>Đang tải dữ liệu...</p>;
  return (
    <div>   
        <h1 className='text-2xl font-bold text-center m-4'>Sửa sản phẩm</h1>
      <Form 
        labelCol={{ flex: '110px' }}
        onFinish={onFinish}
        initialValues={product}
        >
        <Form.Item label="Tên sản phẩm" name="name"
        rules={[
            {required:true,message:"Tên không để trống"},
            {min:6,message:"Tên phải > 6 kí tự"}
        ]}
        >
        <Input placeholder="Tên sản phẩm" />
        </Form.Item>
        <Form.Item label="Ảnh"  name="image" rules={[
            {required:true,message:"Ảnh không để trống"}
        ]}>
            <Input placeholder="1000" />
        </Form.Item>
        <Form.Item label="Giá tiền"  name="price"
        rules={[
            {type:"number",min:1000,message:"Giá phải là số và >1000"},
            {required:true,message:"Giá không để trống"},
        ]}
        >
            <InputNumber min={0}/>
        </Form.Item>

        <Form.Item label="Giá Cũ"  name="oldprice"
        rules={[
            {type:"number",min:1000,message:"Giá phải là số và >1000"},
            {required:true,message:"Giá không để trống"},
        ]}
        >
            <InputNumber min={0}/>
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[
            {pattern:/^\S+@+\S+\.[a-z]{2,6}$/,message:"Mail không đúng định dạng"}
        ]}>
            <Input placeholder='Email'/>
        </Form.Item>
        <Form.Item>
            <Button type="primary" htmlType="submit">Cập Nhật</Button>
        </Form.Item>
        </Form>
    </div>
  )
}

export default EditProduct
