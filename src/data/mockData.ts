import { Product, User } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 25,
    rating: 4.8,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Ergonomic Office Chair',
    description: 'Professional ergonomic office chair with lumbar support, adjustable height, and premium materials for all-day comfort.',
    price: 599.99,
    category: 'Furniture',
    image: 'https://images.pexels.com/photos/6249508/pexels-photo-6249508.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 12,
    rating: 4.6,
    createdAt: '2024-01-14T09:30:00Z'
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, sleep tracking, and 7-day battery life.',
    price: 199.99,
    category: 'Wearables',
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 35,
    rating: 4.5,
    createdAt: '2024-01-13T14:20:00Z'
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    description: '85mm f/1.4 professional portrait lens with exceptional bokeh and sharp image quality for photographers.',
    price: 899.99,
    category: 'Photography',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 8,
    rating: 4.9,
    createdAt: '2024-01-12T11:45:00Z'
  },
  {
    id: '5',
    name: 'Minimalist Desk Lamp',
    description: 'Modern LED desk lamp with adjustable brightness, USB charging port, and sleek minimalist design.',
    price: 79.99,
    category: 'Home & Office',
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 42,
    rating: 4.3,
    createdAt: '2024-01-11T16:00:00Z'
  },
  {
    id: '6',
    name: 'Premium Coffee Maker',
    description: 'Automatic drip coffee maker with programmable settings, thermal carafe, and premium stainless steel construction.',
    price: 249.99,
    category: 'Kitchen',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
    stock: 18,
    rating: 4.7,
    createdAt: '2024-01-10T08:15:00Z'
  }
];

export const mockUser: User = {
  id: '1',
  name: 'Meganathan',
  email: 'meganathan@example.com',
  avatar: 'https://ui-avatars.com/api/?name=Meganathan&background=3b82f6&color=ffffff&size=300',
  joinedAt: '2023-06-15T12:00:00Z',
  role: 'admin'
};