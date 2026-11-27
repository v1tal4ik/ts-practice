export type User = {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  isOnline: boolean;
};

export type Product = {
  readonly id: number;
  title: string;
  price: number;
};

export type Order = {
  id: number;
  products: Product[];
  total: number;
  isPaid: boolean;
};

export type Address = {
  city: string;
  street: string;
  house: number;
};

export type Client = {
  readonly id: number;
  name: string;
  address: Address;
};
