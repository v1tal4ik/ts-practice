export type LogLevel = 'info' | 'warn' | 'error';
export type Role = 'admin' | 'editor' | 'viewer';
export type Action = 'read' | 'write' | 'delete';
export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export type onError = (lang: 'ua' | 'en') => void;

export interface CartItem {
  price: number;
  qty: number;
}

export interface User {
  id: number;
  name: string;
  role: Role;
}

export interface ApiRequestOptions {
  url: string;
  method: ApiMethod;
  body?: {};
  token?: string;
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: number;
  status: OrderStatus;
  total: number;
}
