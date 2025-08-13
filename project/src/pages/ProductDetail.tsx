import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Calendar, Shield, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';


export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<'buy' | 'rent'>('buy');
  const [selectedDates, setSelectedDates] = useState<{startDate: string, endDate: string} | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Mock product data
  const product = {
    id: id || '1',
    name: 'MacBook Pro 14" M3',
    price: 199000,
    rentalPrice: 2500,
    image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 124,
    category: 'Electronics',
    available: true,
    description: 'The most advanced MacBook Pro ever. Supercharged by M3 Pro and M3 Max chips. Built for all the ways you work, play, and create.',
    features: [
      'M3 Pro or M3 Max chip',
      '14-inch Liquid Retina XDR display',
      'Up to 22 hours battery life',
      'Advanced camera and audio',
      'Extensive connectivity'
    ],
    specifications: {
      'Display': '14.2-inch Liquid Retina XDR',
      'Processor': 'Apple M3 Pro chip',
      'Memory': '18GB unified memory',
      'Storage': '512GB SSD',
      'Graphics': 'Integrated GPU'
    }
  };

  const handleAddToCart = () => {
    let rentalDates;
    if (activeTab === 'rent' && selectedDates) {
      const start = new Date(selectedDates.startDate);
      const end = new Date(selectedDates.endDate);
      const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      rentalDates = {
        startDate: selectedDates.startDate,
        endDate: selectedDates.endDate,
        duration
      };
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id + (activeTab === 'rent' ? '-rent' : '-buy'),
        name: product.name,
        price: activeTab === 'rent' ? product.rentalPrice : product.price,
        image: product.image,
        type: activeTab,
        rentalDates
      });
    }

    // Show success message or navigate to cart
    navigate('/cart');
  };

  const canAddToCart = activeTab === 'buy' || (activeTab === 'rent' && selectedDates);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-teal-600 mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to products
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="aspect-square rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-current text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-gray-600">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          {/* Buy/Rent Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
            <button
              onClick={() => setActiveTab('buy')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                activeTab === 'buy'
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setActiveTab('rent')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                activeTab === 'rent'
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Rent
            </button>
          </div>

          {/* Price */}
          <div className="mb-6">
            {activeTab === 'buy' ? (
              <div className="text-3xl font-bold text-gray-900">
                ₹{product.price.toLocaleString()}
              </div>
            ) : (
              <div>
                <div className="text-3xl font-bold text-teal-600">
                  ₹{product.rentalPrice.toLocaleString()}/day
                </div>
                <p className="text-gray-600 mt-1">Minimum rental period: 1 day</p>
              </div>
            )}
          </div>

          {/* Rental Calendar */}
          {activeTab === 'rent' && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Select Rental Period</h3>
              <Calendar
                onDateSelect={setSelectedDates}
                selectedDates={selectedDates}
              />
              {selectedDates && (
                <div className="mt-4 p-4 bg-teal-50 rounded-lg">
                  <p className="text-sm text-teal-700">
                    <strong>Rental Period:</strong> {selectedDates.startDate} to {selectedDates.endDate}
                  </p>
                  <p className="text-sm text-teal-700">
                    <strong>Duration:</strong> {Math.ceil((new Date(selectedDates.endDate).getTime() - new Date(selectedDates.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
                  </p>
                  <p className="text-lg font-semibold text-teal-700 mt-2">
                    Total: ₹{(product.rentalPrice * Math.ceil((new Date(selectedDates.endDate).getTime() - new Date(selectedDates.startDate).getTime()) / (1000 * 60 * 60 * 24))).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
              >
                -
              </button>
              <span className="text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!canAddToCart}
            className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors ${
              canAddToCart
                ? 'bg-teal-600 text-white hover:bg-teal-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Add to Cart</span>
          </button>

          {/* Features */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center text-gray-600">
              <Truck className="w-5 h-5 mr-3" />
              <span>Free delivery within 24 hours</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Shield className="w-5 h-5 mr-3" />
              <span>1 year warranty included</span>
            </div>
            <div className="flex items-center text-gray-600">
              <RotateCcw className="w-5 h-5 mr-3" />
              <span>30-day return policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-16">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button className="border-b-2 border-teal-500 py-2 px-1 text-sm font-medium text-teal-600">
              Description
            </button>
            <button className="py-2 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">
              Specifications
            </button>
            <button className="py-2 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">
              Reviews
            </button>
          </nav>
        </div>

        <div className="py-8">
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-4">{product.description}</p>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}






