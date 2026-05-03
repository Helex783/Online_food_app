import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, User, Menu, X, Heart, Star, Coffee, ChevronRight, Filter, Package } from 'lucide-react';

const BrownBagGrocery = () => {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [showCart, setShowCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['all', 'bakery', 'dairy', 'snacks', 'beverages'];

  const sampleProducts = [
    { id: 1, title: 'Artisan Sourdough Bread', category: 'bakery', price: 6.99, image: '🍞', rating: 4.9, description: 'Freshly baked sourdough with crispy crust' },
    { id: 2, title: 'Whole Wheat Bagels', category: 'bakery', price: 4.99, image: '🥯', rating: 4.7, description: 'Pack of 6 freshly baked bagels' },
    { id: 3, title: 'Chocolate Croissants', category: 'bakery', price: 5.49, image: '🥐', rating: 4.8, description: 'Buttery croissants with dark chocolate' },
    { id: 4, title: 'Organic Whole Milk', category: 'dairy', price: 4.49, image: '🥛', rating: 4.6, description: 'Farm-fresh organic whole milk' },
    { id: 5, title: 'Aged Cheddar Cheese', category: 'dairy', price: 7.99, image: '🧀', rating: 4.8, description: 'Sharp aged cheddar, 12 months' },
    { id: 6, title: 'Greek Yogurt', category: 'dairy', price: 3.99, image: '🥛', rating: 4.5, description: 'Creamy Greek yogurt, plain' },
    { id: 7, title: 'Dark Chocolate Bar', category: 'snacks', price: 3.49, image: '🍫', rating: 4.7, description: '70% cacao organic dark chocolate' },
    { id: 8, title: 'Salted Pretzels', category: 'snacks', price: 2.99, image: '🥨', rating: 4.4, description: 'Crunchy salted pretzels' },
    { id: 9, title: 'Premium Coffee Beans', category: 'beverages', price: 12.99, image: '☕', rating: 4.9, description: 'Single-origin Ethiopian coffee beans' },
    { id: 10, title: 'Honey Granola', category: 'snacks', price: 5.99, image: '🥣', rating: 4.6, description: 'Organic honey and oat granola' },
    { id: 11, title: 'Almond Butter', category: 'snacks', price: 8.99, image: '🥜', rating: 4.8, description: 'Creamy roasted almond butter' },
    { id: 12, title: 'Herbal Tea Collection', category: 'beverages', price: 6.49, image: '🍵', rating: 4.5, description: 'Assorted herbal tea bags' },
  ];

  useEffect(() => {
    setProducts(sampleProducts);
    setFilteredProducts(sampleProducts);
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm, priceRange, products]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 via-orange-900 to-amber-900 shadow-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-amber-100 p-2 rounded-xl">
                <Package className="w-8 h-8 text-amber-900" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-amber-50">
                  Brown Bag Market
                </h1>
                <p className="text-xs text-amber-200">Your Neighborhood Store</p>
              </div>
            </div>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-700 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search our products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-amber-200 rounded-full focus:border-amber-500 focus:outline-none transition-colors bg-amber-50"
                />
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="p-2 hover:bg-amber-800 rounded-full transition-colors">
                <Heart className="w-6 h-6 text-amber-100" />
              </button>
              <button className="p-2 hover:bg-amber-800 rounded-full transition-colors">
                <User className="w-6 h-6 text-amber-100" />
              </button>
              <button 
                onClick={() => setShowCart(!showCart)}
                className="relative p-2 hover:bg-amber-800 rounded-full transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-amber-100" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-100" /> : <Menu className="w-6 h-6 text-amber-100" />}
            </button>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-700 w-5 h-5" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-amber-200 rounded-full focus:border-amber-500 focus:outline-none bg-amber-50"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-orange-800 to-amber-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Welcome to Brown Bag Market</h2>
          <p className="text-amber-100 text-lg">Fresh, Quality Products Delivered to Your Door</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="lg:w-64">
            <div className="bg-white border-4 border-amber-200 rounded-2xl shadow-xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-amber-900">Filters</h3>
                <Filter className="w-5 h-5 text-amber-700" />
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold text-amber-800 mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all font-medium ${
                        selectedCategory === cat
                          ? 'bg-gradient-to-r from-amber-700 to-orange-700 text-white shadow-lg'
                          : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border-2 border-amber-200'
                      }`}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="font-semibold text-amber-800 mb-3">Price Range</h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full accent-amber-700"
                  />
                  <div className="flex justify-between text-sm text-amber-700 font-semibold">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-amber-900">
                Our Products
                <span className="text-sm font-normal text-amber-700 ml-2">
                  ({filteredProducts.length} items)
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div 
                  key={product.id}
                  className="bg-white border-4 border-amber-200 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:border-amber-400"
                >
                  <div className="relative bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 p-8">
                    <div className="text-7xl text-center">{product.image}</div>
                    <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors border-2 border-amber-200">
                      <Heart className="w-5 h-5 text-amber-400 hover:text-red-500" />
                    </button>
                  </div>
                  
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border-2 border-amber-300">
                        {product.category}
                      </span>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-orange-500 fill-current" />
                        <span className="text-sm text-amber-800 ml-1 font-semibold">{product.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-lg text-amber-900 mb-2">{product.title}</h3>
                    <p className="text-sm text-amber-700 mb-4 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-amber-800">${product.price}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-gradient-to-r from-amber-700 to-orange-700 text-white px-4 py-2 rounded-full hover:from-amber-800 hover:to-orange-800 transition-all flex items-center space-x-2 shadow-md hover:shadow-xl"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span className="text-sm font-bold">Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowCart(false)}>
          <div 
            className="absolute right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-amber-50 to-orange-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b-4 border-amber-300 bg-gradient-to-r from-amber-800 to-orange-800">
                <h2 className="text-2xl font-bold text-amber-50">Your Cart</h2>
                <button onClick={() => setShowCart(false)} className="p-2 hover:bg-amber-700 rounded-full transition-colors">
                  <X className="w-6 h-6 text-amber-50" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-amber-300 mx-auto mb-4" />
                    <p className="text-amber-700 font-semibold">Your cart is empty</p>
                    <p className="text-amber-600 text-sm mt-2">Start adding some delicious items!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center space-x-4 bg-white border-3 border-amber-200 p-4 rounded-xl shadow-md">
                        <div className="text-4xl">{item.image}</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-amber-900">{item.title}</h4>
                          <p className="text-amber-700 font-bold">${item.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 bg-amber-100 border-2 border-amber-400 rounded-full hover:bg-amber-200 transition-colors font-bold text-amber-800"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-bold text-amber-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 bg-amber-100 border-2 border-amber-400 rounded-full hover:bg-amber-200 transition-colors font-bold text-amber-800"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t-4 border-amber-300 p-6 space-y-4 bg-white">
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-amber-900">Total:</span>
                    <span className="text-amber-800">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-amber-700 to-orange-700 text-white py-4 rounded-full hover:from-amber-800 hover:to-orange-800 transition-all font-bold text-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                    <span>Proceed to Checkout</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrownBagGrocery;