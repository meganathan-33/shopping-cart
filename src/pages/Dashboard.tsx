import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Plus, ShoppingCart, TrendingUp, Users, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Dashboard: React.FC = () => {
  const { state } = useApp();
  
  const totalProducts = state.products.length;
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const averageRating = (state.products.reduce((sum, product) => sum + product.rating, 0) / state.products.length).toFixed(1);
  const totalValue = state.products.reduce((sum, product) => sum + (product.price * product.stock), 0);

  const recentProducts = state.products.slice(-3).reverse();

  const stats = [
    {
      label: 'Total Products',
      value: totalProducts,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Cart Items',
      value: totalCartItems,
      icon: ShoppingCart,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      label: 'Inventory Value',
      value: `$${totalValue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      label: 'Average Rating',
      value: averageRating,
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to ProductHub
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Manage your products, track inventory, and grow your business with our comprehensive product management platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/add-product"
            className="group flex flex-col items-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors duration-200"
          >
            <div className="p-4 bg-blue-600 rounded-full group-hover:bg-blue-700 transition-colors duration-200">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mt-4">Add New Product</h3>
            <p className="text-gray-600 text-center mt-2">Create and add a new product to your inventory</p>
          </Link>

          <Link
            to="/products"
            className="group flex flex-col items-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors duration-200"
          >
            <div className="p-4 bg-green-600 rounded-full group-hover:bg-green-700 transition-colors duration-200">
              <Package className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mt-4">View All Products</h3>
            <p className="text-gray-600 text-center mt-2">Browse and manage your complete product catalog</p>
          </Link>

          <Link
            to="/account"
            className="group flex flex-col items-center p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors duration-200"
          >
            <div className="p-4 bg-purple-600 rounded-full group-hover:bg-purple-700 transition-colors duration-200">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mt-4">Account Settings</h3>
            <p className="text-gray-600 text-center mt-2">Update your profile and account preferences</p>
          </Link>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recently Added Products</h2>
          <Link
            to="/products"
            className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
          >
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;