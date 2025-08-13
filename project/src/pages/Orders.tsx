import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, MapPin, Phone } from 'lucide-react';

export default function Orders() {
  const location = useLocation();
  const orderPlaced = location.state?.orderPlaced;
  const [selectedTab, setSelectedTab] = useState<'active' | 'completed'>('active');

  // Mock orders data
  const orders = [
    {
      id: 'ORD001',
      date: '2024-01-15',
      status: 'delivered',
      total: 85000,
      items: [
        { name: 'DSLR Camera Kit', type: 'rent', duration: '7 days' }
      ],
      address: '123 MG Road, Bandra West, Mumbai - 400050',
      rider: { name: 'Raj Patel', phone: '+91 9876543210' }
    },
    {
      id: 'ORD002',
      date: '2024-01-10',
      status: 'in-transit',
      total: 25000,
      items: [
        { name: 'Premium Office Chair', type: 'buy', duration: null }
      ],
      address: '456 Business District, Andheri East, Mumbai - 400069',
      rider: { name: 'Amit Kumar', phone: '+91 9876543211' }
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-transit':
        return <Truck className="w-5 h-5 text-blue-600" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'in-transit':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-yellow-600 bg-yellow-100';
    }
  };

  const activeOrders = orders.filter(order => order.status !== 'delivered');
  const completedOrders = orders.filter(order => order.status === 'delivered');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      {/* Success message */}
      {orderPlaced && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 bounce-in">
          <div className="flex items-center">
            <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-green-900">Order Placed Successfully!</h3>
              <p className="text-green-700">Your order has been confirmed and will be processed soon.</p>
            </div>
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8">
        <button
          onClick={() => setSelectedTab('active')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            selectedTab === 'active'
              ? 'bg-white text-teal-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Active Orders ({activeOrders.length})
        </button>
        <button
          onClick={() => setSelectedTab('completed')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            selectedTab === 'completed'
              ? 'bg-white text-teal-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Completed ({completedOrders.length})
        </button>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {(selectedTab === 'active' ? activeOrders : completedOrders).map((order) => (
          <div key={order.id} className="bg-white rounded-lg shadow-sm border p-6 hover-scale">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Package className="w-6 h-6 text-gray-400" />
                <div>
                  <h3 className="font-semibold text-gray-900">Order #{order.id}</h3>
                  <p className="text-sm text-gray-600">Placed on {order.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(order.status)}
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                  {order.status.replace('-', ' ')}
                </span>
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.type === 'rent' ? `Rental - ${item.duration}` : 'Purchase'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className="flex items-start space-x-3 mb-4 text-sm">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
              <p className="text-gray-600">{order.address}</p>
            </div>

            {/* Rider Info */}
            {order.rider && (
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {order.rider.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{order.rider.name}</p>
                    <p className="text-sm text-gray-600">Delivery Partner</p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 text-teal-600 hover:text-teal-700">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">Call</span>
                </button>
              </div>
            )}

            {/* Total */}
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-gray-600">Total Amount</span>
              <span className="text-lg font-semibold text-gray-900">
                ₹{order.total.toLocaleString()}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 mt-4">
              <button className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                Track Order
              </button>
              {order.status === 'delivered' && (
                <button className="flex-1 py-2 px-4 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                  Rate & Review
                </button>
              )}
            </div>
          </div>
        ))}

        {(selectedTab === 'active' ? activeOrders : completedOrders).length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {selectedTab} orders
            </h3>
            <p className="text-gray-600">
              {selectedTab === 'active' 
                ? "You don't have any active orders right now"
                : "You haven't completed any orders yet"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}