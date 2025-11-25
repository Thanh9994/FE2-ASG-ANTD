import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import axios from 'axios'
import type { IProduct } from '../../types/interface'
import { Table, Button, Popconfirm, message } from 'antd';
import { useNavigate } from 'react-router-dom';
// type Props = {}

const ListProduct = () => {
    const queryclient = useQueryClient()
    const nav = useNavigate()
  const {data,isLoading,isError} = useQuery<IProduct[]>({
    queryKey: ["AllProduct"],
    queryFn: async ()=>{
      const {data} = await axios.get("http://localhost:3000/products")
      return data
    },
    // enabled: !queryclient.getQueryData(["AllProduct"])
     staleTime:Infinity
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`http://localhost:3000/products/${id}`)
    },
    onSuccess: () => {
      message.success('Xóa Thành Công')
      queryclient.invalidateQueries({ queryKey: ["AllProduct"] })
    }
  })
  if (isLoading) return <>Loading</>
  if (isError) return <>Lỗi......</>
const columns = [
    {
        title: 'No.',
        dataIndex: 'key',
        key: 'key',
        render:(_:any,__:any,index:number)=>index+1
    },
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: 'Image',
        dataIndex: 'image',
        key: 'image',
        render: (url:string)=><img width={90} src={url} alt="Product" />
    },
    {
        title: 'Price',
        dataIndex: 'price',
        key: 'price',
    },
    {
        title: 'Price',
        dataIndex: 'oldprice',
        key: 'oldprice',
    },
    {
        title: 'Action',
        dataIndex: 'id',
        key: 'id',
        render: (id: number) => (
          <div className='flex gap-2'>
            <Button color="primary" variant="solid" onClick={() => nav(`/admin/products/${id}`)}>
              Sửa
            </Button>          
          <Popconfirm
              title="Delete product"
              description="Bạn có chắc muốn xóa?"
              onConfirm={() => deleteMutation.mutate(id)}
              okText="Yes"
              cancelText="No"
          >
              <Button danger >Delete</Button>
          </Popconfirm>
          </div>
        ),
    },
];
  return (
    <div>
       <Table rowKey="id" dataSource={data??[]} columns={columns} />;
    </div>
  )
}

export default ListProduct