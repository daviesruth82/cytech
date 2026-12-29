
export type Category = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  category: Category;
};

export type ProductParams = {
  search?: string;
  categoryId?: string;
};
