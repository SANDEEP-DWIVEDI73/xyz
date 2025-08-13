import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, CreditCard, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const { items, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('morning');
  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  const addresses = [
    { id: 'home', label: 'Home', address: '123 MG Road, Bandra West, Mumbai - 400050' },
    { id: 'office', label: 'Office', address: '456 Business District, Andheri East, Mumbai - 400069' }
  ];

  const timeSlots = [
    { id: 'morning', label: 'Morning', time: '9:00 AM - 1:00 PM' },
    { id: 'afternoon', label: 'Afternoon', time: '1:00 PM - 6:00 PM' },
    { id: 'evening', label: 'Evening', time: '6:00 PM - 10:00 PM' }
  ];

  const handlePlaceOrder = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clear cart and navigate to success
    clearCart();
    navigate('/orders', { state: { orderPlaced: true } });
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      {/* Back button */}
      <button
        onClick={() => navigate('/cart')}
        className="flex items-center text-gray-600 hover:text-teal-600 mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to cart
      </button>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Delivery Address */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Delivery Address
            </h2>
            <div className="space-y-3">
              {addresses.map((address) => (
                <label key={address.id} className="flex items-start">
                  <input
                    type="radio"
                    name="address"
                    value={address.id}
                    checked={selectedAddress === address.id}
                    onChange={(e) => setSelectedAddress(e.target.value)}
                    className="mt-1 text-teal-600 focus:ring-teal-500"
                  />
                  <div className="ml-3">
                    <p className="font-medium text-gray-900">{address.label}</p>
                    <p className="text-sm text-gray-600">{address.address}</p>
                  </div>
                </label>
              ))}
            </div>
            <button className="mt-4 text-teal-600 hover:text-teal-700 text-sm font-medium">
              + Add New Address
            </button>
          </div>

          {/* Delivery Time */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Delivery Time
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {timeSlots.map((slot) => (
                <label
                  key={slot.id}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedTimeSlot === slot.id
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="timeSlot"
                    value={slot.id}
                    checked={selectedTimeSlot === slot.id}
                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <p className="font-medium text-gray-900">{slot.label}</p>
                    <p className="text-sm text-gray-600">{slot.time}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <CreditCard className="w-5 h-5 mr-2" />
              Payment Method
            </h2>
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="razorpay"
                  checked={paymentMethod === 'razorpay'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-teal-600 focus:ring-teal-500"
                />
                <span className="ml-3">Credit/Debit Card or UPI</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-teal-600 focus:ring-teal-500"
                />
                <span className="ml-3">Cash on Delivery</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
            
            {/* Order Items */}
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-600">
                      {item.type === 'rent' ? 'Rental' : 'Purchase'} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">
                    ₹{((item.type === 'rent' && item.rentalDates 
                      ? item.price * item.rentalDates.duration 
                      : item.price) * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{getTotalPrice().toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-3">
                <span>Total</span>
                <span className="text-teal-600">₹{getTotalPrice().toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full mt-6 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}