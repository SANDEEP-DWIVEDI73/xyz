import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Grid, List, Star } from 'lucide-react';
import img1 from '../assets/pic1.jpeg'

interface Product {
  id: string;
  name: string;
  price: number;
  rentalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  available: boolean;
  type: 'both' | 'buy' | 'rent';
}

export default function Products() {
  const [searchParams] = useSearchParams();
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'MacBook Pro 14" M3',
      price: 199000,
      rentalPrice: 2500,
      image: img1,
      rating: 4.8,
      reviews: 124,
      category: 'electronics',
      available: true,
      type: 'both'
    },
    {
      id: '2',
      name: 'Premium Office Chair',
      price: 25000,
      rentalPrice: 500,
      image: 'https://images.pexels.com/photos/586083/pexels-photo-586083.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      reviews: 89,
      category: 'furniture',
      available: true,
      type: 'both'
    },
    {
      id: '3',
      name: 'DSLR Camera Kit',
      price: 85000,
      rentalPrice: 1200,
      image: img1,
      rating: 4.9,
      reviews: 67,
      category: 'electronics',
      available: true,
      type: 'both'
    },
    {
      id: '4',
      name: 'Power Drill Set',
      price: 8500,
      rentalPrice: 200,
      image: 'https://images.pexels.com/photos/1249611/pexels-photo-1249611.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.5,
      reviews: 156,
      category: 'tools',
      available: true,
      type: 'both'
    },
    {
      id: '5',
      name: 'Air Purifier',
      price: 15000,
      rentalPrice: 300,
      image: img1,
      rating: 4.7,
      reviews: 203,
      category: 'appliances',
      available: true,
      type: 'both'
    },
    {
      id: '6',
      name: 'Gaming Console',
      price: 45000,
      rentalPrice: 800,
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 312,
      category: 'electronics',
      available: true,
      type: 'both'
    }
  ]);

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    type: searchParams.get('type') || '',
    search: searchParams.get('search') || ''
  });

  useEffect(() => {
    let filtered = products;

    if (filters.category) {
      filtered = filtered.filter(p => 
        p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.type) {
      filtered = filtered.filter(p => 
        p.type === filters.type || p.type === 'both'
      );
    }

    if (filters.search) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [filters, products]);

  const categories = ['electronics', 'furniture', 'appliances', 'tools'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </h3>
            
            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-3">Category</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="category"
                    value=""
                    checked={filters.category === ''}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                    className="text-teal-600 focus:ring-teal-500"
                  />
                  <span className="ml-2 text-sm">All Categories</span>
                </label>
                {categories.map(category => (
                  <label key={category} className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={filters.category === category}
                      onChange={(e) => setFilters({...filters, category: e.target.value})}
                      className="text-teal-600 focus:ring-teal-500"
                    />
                    <span className="ml-2 text-sm capitalize">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-3">Type</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="type"
                    value=""
                    checked={filters.type === ''}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="text-teal-600 focus:ring-teal-500"
                  />
                  <span className="ml-2 text-sm">All Types</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="type"
                    value="buy"
                    checked={filters.type === 'buy'}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="text-teal-600 focus:ring-teal-500"
                  />
                  <span className="ml-2 text-sm">Buy Only</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="type"
                    value="rent"
                    checked={filters.type === 'rent'}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="text-teal-600 focus:ring-teal-500"
                  />
                  <span className="ml-2 text-sm">Rent Only</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Products</h1>
              <p className="text-gray-600">{filteredProducts.length} products found</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Products */}
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow hover-scale"
              >
                <div className={`${viewMode === 'list' ? 'flex' : ''}`}>
                  <div className={`${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  </div>
                  <div className="p-4 flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-current text-yellow-400" />
                        <span className="ml-1 text-sm text-gray-600">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Buy:</span>
                        <span className="font-semibold">₹{product.price.toLocaleString()}</span>
                      </div>
                      {product.rentalPrice && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Rent:</span>
                          <span className="font-semibold text-teal-600">
                            ₹{product.rentalPrice}/day
                          </span>
                        </div>
                      )}
                    </div>
                    {product.available ? (
                      <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        Available
                      </span>
                    ) : (
                      <span className="inline-block mt-2 px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}