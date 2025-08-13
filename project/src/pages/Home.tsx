import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Clock, Zap } from 'lucide-react';
import hukka from '../assets/hukka.jpg'
import Electronic from '../assets/Electronic.jpg'

export default function Home() {
  const categories = [
    { id: '1', name: 'Electronics', image: {Electronic}, count: '150+ items' },
    { id: '2', name: 'Furniture', image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=300', count: '200+ items' },
    { id: '3', name: 'Appliances', image: 'https://images.pexels.com/photos/4352247/pexels-photo-4352247.jpeg?auto=compress&cs=tinysrgb&w=300', count: '80+ items' },
    { id: '4', name: 'Tools', image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=300', count: '120+ items' },
  ];

  const features = [
    { icon: Truck, title: 'Fast Delivery', desc: 'Same day delivery available' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure transactions' },
    { icon: Clock, title: 'Flexible Rental', desc: 'Rent for hours, days, or weeks' },
    { icon: Zap, title: 'Quick Service', desc: 'Instant booking confirmation' },
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
<section className="bg-gradient-to-br from-black via-zinc-900 to-amber-900 text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 ">
          Premium Products
          <span className="block gradient-text bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Buy or Rent
          </span>
        </h1>
        <p className="text-xl mb-8 text-amber-100">
          Access quality products instantly. Buy what you need, rent what you don't. 
          Fast delivery, flexible terms, premium experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/products"
            className="inline-flex items-center px-8 py-3 bg-white text-amber-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <Link
            to="/products?type=rent"
            className="inline-flex items-center px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-amber-900 transition-colors"
          >
            Browse Rentals
          </Link>
        </div>
      </div>
      <div className="relative">
        <img
          src={hukka}
          alt="Premium products"
          className=" rounded-2xl w-full h-[400px] backdrop-blur hover:bg-black/60 transition-all duration-500 transform hover:scale-105 hover:border-amber-500/50 cursor-pointer"
        />
      </div>
    </div>
  </div>
</section>


      {/* Features */}
      <section className="py-16 bg-white ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center hover-scale">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600">Discover our wide range of premium products</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.name.toLowerCase()}`}
                className="group relative overflow-hidden rounded-xl hover-scale"
              >
                <div className="aspect-square">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-opacity" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">{category.name}</h3>
                    <p className="text-sm opacity-90">{category.count}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-black via-zinc-900 to-amber-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of satisfied customers who trust Hukka for their product needs
          </p>
          <div className="flex items-center justify-center space-x-2 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current text-yellow-400" />
            ))}
            <span className="ml-2 text-lg">4.9/5 from 2,500+ reviews</span>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center px-8 py-3 bg-white text-teal-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Shopping
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}







