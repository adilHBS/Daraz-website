
import React, { useState, useEffect } from 'react';
import {
  FaStar,
  FaSearch,
  FaShoppingCart,
  FaTimes
} from 'react-icons/fa';

import Herosection from './components/Herosection.jsx';
import './App.css';
import Navbar from './components/Navbar.jsx';
import Slider from './components/Slider.jsx';
import Footer from './components/Footer.jsx';
import Herosection2 from './components/Hero-section2.jsx';
import HeroSection3 from './components/Hero-section3.jsx';

function App() {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [carts, setCarts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch Products and Carts API
  useEffect(() => {

    Promise.all([
      fetch('https://dummyjson.com/products?limit=0')
        .then(res => {
          if (!res.ok) throw new Error('Products API Error');
          return res.json();
        }),

      fetch('https://dummyjson.com/carts')
        .then(res => {
          if (!res.ok) throw new Error('Carts API Error');
          return res.json();
        })

    ])

      .then(([productData, cartData]) => {

        console.log('Total Products:', productData.total);
        console.log('Fetched Products:', productData.products.length);

        console.log('Total Carts:', cartData.total);

        setProducts(productData.products);
        setFilteredProducts(productData.products);

        setCarts(cartData.carts);

        setLoading(false);

      })

      .catch(error => {
        console.error('API Error:', error);
        setLoading(false);
      });

  }, []);

  // Search Logic
  const handleSearch = (e) => {

    const term = e.target.value.toLowerCase();

    setSearchTerm(term);

    const filtered = products.filter(p => {

      const matchSearch = p.title.toLowerCase().includes(term);

      const matchCategory =
        selectedCategory === 'all' ||
        p.category === selectedCategory;

      return matchSearch && matchCategory;

    });

    setFilteredProducts(filtered);

  };

  // Category Filter Logic
  const filterByCat = (cat) => {

    setSelectedCategory(cat);

    const filtered = products.filter(p => {

      const matchCategory =
        cat === 'all' || p.category === cat;

      const matchSearch =
        p.title.toLowerCase().includes(searchTerm);

      return matchCategory && matchSearch;

    });

    setFilteredProducts(filtered);

  };

  return (

    <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <Slider />

      <div className="container mx-auto p-4">

        {/* SEARCH BAR */}

        <div className="my-6 flex items-center bg-white border rounded-sm px-4 py-3">

          <FaSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search Products..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full outline-none ml-3"
          />

        </div>

        {/* CATEGORY BUTTONS */}

        <div className="flex flex-wrap gap-2 my-6">

          {[
            'all',
            'beauty',
            'fragrances',
            'furniture',
            'groceries',
            'home-decoration',
            'kitchen-accessories',
            'laptops',
            'mens-shirts',
            'mens-shoes',
            'mens-watches',
            'mobile-accessories',
            'motorcycle',
            'skin-care',
            'smartphones',
            'sports-accessories',
            'sunglasses',
            'tablets',
            'tops',
            'vehicle',
            'womens-bags',
            'womens-dresses',
            'womens-jewellery',
            'womens-shoes',
            'womens-watches'
          ].map(cat => (

            <button
              key={cat}
              onClick={() => filterByCat(cat)}
              className="bg-white px-5 py-2 rounded-sm shadow-sm hover:text-[#f85606] hover:shadow-md capitalize text-sm font-medium border border-transparent hover:border-orange-500 transition"
            >

              {cat === 'all'
                ? 'All Products'
                : cat.replaceAll('-', ' ')}

            </button>

          ))}

        </div>

        {/* PRODUCTS SECTION */}

        {loading ? (

          <div className="text-center py-20 text-xl text-gray-600 animate-pulse">

            Loading amazing products...

          </div>

        ) : (

          <>

            <h2 className="text-xl font-bold mb-4">

              Products ({filteredProducts.length})

            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">

              {filteredProducts.map(p => (

                <div
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className="bg-white p-3 rounded-sm shadow hover:shadow-xl transition-all cursor-pointer group"
                >

                  <div className="h-40 flex items-center justify-center overflow-hidden mb-3">

                    <img
                      src={p.thumbnail}
                      className="max-h-full object-contain group-hover:scale-105 transition duration-300"
                      alt={p.title}
                    />

                  </div>

                  <h2 className="text-sm h-10 overflow-hidden leading-tight text-gray-800 group-hover:text-[#f85606]">

                    {p.title}

                  </h2>

                  <p className="text-[#f85606] text-lg font-bold mt-2">

                    Rs. {(p.price * 280).toFixed(0)}

                  </p>

                  <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-1">

                    <div className="flex text-yellow-400">

                      <FaStar />
                      <FaStar />
                      <FaStar />

                    </div>

                    <span>
                      ({p.reviews?.length || 0} Reviews)
                    </span>

                  </div>

                </div>

              ))}

            </div>

            {filteredProducts.length === 0 && (

              <p className="text-center py-10 text-gray-500">

                No products found!

              </p>

            )}

          </>

        )}

      </div>

      {/* PRODUCT DETAILS MODAL */}

      {selectedProduct && (

        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4 backdrop-blur-sm">

          <div className="bg-white rounded-md max-w-4xl w-full relative p-6 flex flex-col md:flex-row gap-8">

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-black"
            >

              <FaTimes />

            </button>

            <div className="md:w-1/2 flex items-center justify-center">

              <img
                src={selectedProduct.thumbnail}
                className="max-h-80 object-contain"
                alt={selectedProduct.title}
              />

            </div>

            <div className="md:w-1/2">

              <span className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-600 uppercase mb-4 inline-block">

                {selectedProduct.category}

              </span>

              <h2 className="text-2xl font-bold mb-4">

                {selectedProduct.title}

              </h2>

              <div className="flex items-center gap-2 mb-4">

                <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded flex items-center gap-1 text-sm font-bold">

                  {selectedProduct.rating} <FaStar />

                </span>

                <span className="text-gray-400 text-sm">

                  {selectedProduct.reviews?.length || 0} Reviews

                </span>

              </div>

              <p className="text-gray-600 text-sm mb-6 leading-relaxed">

                {selectedProduct.description}

              </p>

              <p className="text-[#f85606] text-4xl font-bold mb-6 italic">

                Rs. {(selectedProduct.price * 280).toFixed(0)}

              </p>

              <div className="flex gap-4">

                <button className="flex-1 bg-[#26abd4] text-white py-3 font-bold hover:bg-[#1d8fb3] transition">

                  Buy Now

                </button>

                <button className="flex-1 bg-[#f85606] text-white py-3 font-bold hover:bg-[#d44905] transition">

                  Add to Cart

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* CARTS SECTION */}

      <div className="container mx-auto p-4">

        <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">

          <FaShoppingCart className="text-[#f85606]" />

          Shopping Carts ({carts.length})

        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {carts.map(cart => (

            <div
              key={cart.id}
              className="bg-white p-5 rounded shadow"
            >

              <h3 className="font-bold text-lg mb-3">

                Cart ID: {cart.id}

              </h3>

              <p>User ID: {cart.userId}</p>

              <p>Total Products: {cart.totalProducts}</p>

              <p>Total Quantity: {cart.totalQuantity}</p>

              <p className="text-[#f85606] font-bold mt-2">

                Total: Rs. {(cart.total * 280).toFixed(0)}

              </p>

              <p className="text-green-600 font-bold">

                Discounted Total: Rs. {(cart.discountedTotal * 280).toFixed(0)}

              </p>

              <div className="mt-4 border-t pt-3">

                {cart.products.map(item => (

                  <div
                    key={item.id}
                    className="flex justify-between text-sm py-2"
                  >

                    <span>{item.title}</span>

                    <span>Qty: {item.quantity}</span>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* OTHER COMPONENTS */}

      <Herosection />

      <Herosection2 />

      <HeroSection3 />

      <Footer />

    </div>

  );

}

export default App;
