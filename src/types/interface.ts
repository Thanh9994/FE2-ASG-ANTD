export interface IProduct {
  name: string;
  price: number;
  oldprice: number;
  id: number;
  image: string;
  category: string;
}

export interface ICart {
  id: number;
  name: string;
  image: string;
  price: number;
  oldprice: number;
  category: string;
  quantity: number;   
}