'use client';

import { getTires, searchTires } from '@/actions/tires';
import { useState, useEffect } from 'react';


export default function Home() {
  const [searchSize, setSearchSize] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [tires, setTires] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Available tire brands for filtering
  const availableBrands = [
    'Michelin', 'Bridgestone', 'Continental', 'Goodyear', 
    'Pirelli', 'Dunlop', 'Yokohama', 'Hankook'
  ];

  // Real search function using your server actions
  const searchTiresData = async (size, brands) => {
    setLoading(true);
    
    try {
      let result;
      
      // If we have a tire size, search by that
      if (size.trim()) {
        result = await searchTires(size.trim());
      } else {
        // If no size but brands selected, get all and filter
        result = await getTires();
      }
      
      let filteredTires = result.success ? result.data : [];
      
      // Filter by selected brands if any
      if (brands.length > 0 && filteredTires.length > 0) {
        filteredTires = filteredTires.filter(tire => 
          brands.includes(tire.brand)
        );
      }

      setTires(filteredTires);
      setSearchPerformed(true);
    } catch (error) {
      console.error('Search error:', error);
      setTires([]);
      setSearchPerformed(true);
    } finally {
      setLoading(false);
    }
  };

  // Load all tires on initial page load
  useEffect(() => {
    const loadInitialTires = async () => {
      setLoading(true);
      try {
        const result = await getTires();
        if (result.success) {
          setTires(result.data);
        }
      } catch (error) {
        console.error('Error loading initial tires:', error);
      } finally {
        setLoading(false);
        setSearchPerformed(true);
      }
    };

    loadInitialTires();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    await searchTiresData(searchSize, selectedBrands);
  };

  const handleBrandChange = (brand) => {
    const newSelectedBrands = selectedBrands.includes(brand) 
      ? selectedBrands.filter(b => b !== brand)
      : [...selectedBrands, brand];
    
    setSelectedBrands(newSelectedBrands);
    
    // Auto-search when brand selection changes
    searchTiresData(searchSize, newSelectedBrands);
  };

  const clearFilters = async () => {
    setSearchSize('');
    setSelectedBrands([]);
    
    // Load all tires when filters are cleared
    setLoading(true);
    try {
      const result = await getTires();
      if (result.success) {
        setTires(result.data);
      }
    } catch (error) {
      console.error('Error loading all tires:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getConditionColor = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'new': return 'bg-green-100 text-green-800 border-green-300';
      case 'used': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'refurbished': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { text: 'Out of Stock', color: 'text-red-600' };
    if (stock <= 5) return { text: `Only ${stock} left`, color: 'text-orange-600' };
    return { text: `${stock} in stock`, color: 'text-green-600' };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🚗 Tire Search</h1>
          <p className="text-lg text-gray-600">Find the perfect tires for your vehicle</p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSearch}>
            {/* Tire Size Search */}
            <div className="mb-6">
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Tire Size
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={searchSize}
                  onChange={(e) => setSearchSize(e.target.value)}
                  placeholder="Enter tire size (e.g., 195/65R15, 205/55R16)"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50"
                >
                  {loading ? 'Searching...' : 'Search Tires'}
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Enter tire size in format: Width/Aspect Ratio + Construction + Rim Diameter
              </p>
            </div>

            {/* Brand Filter Checkboxes */}
            <div className="mb-6">
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Filter by Brand (Optional)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
                {availableBrands.map((brand) => (
                  <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Clear Filters Button */}
            {(searchSize || selectedBrands.length > 0) && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-gray-600 hover:text-gray-800 underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </form>

          {/* Active Filters Display */}
          {(searchSize || selectedBrands.length > 0) && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-blue-800 font-medium mb-2">Active Filters:</p>
              <div className="flex flex-wrap gap-2">
                {searchSize && (
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    Size: {searchSize}
                  </span>
                )}
                {selectedBrands.map((brand) => (
                  <span key={brand} className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-2 text-gray-600">Loading tires...</p>
          </div>
        )}

        {/* Results */}
        {!loading && searchPerformed && (
          <div>
            {tires.length === 0 ? (
              // No Results
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <div className="mb-4">
                    <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No tires found</h3>
                  <p className="text-gray-500">
                    {(searchSize || selectedBrands.length > 0) 
                      ? 'Try adjusting your search criteria.' 
                      : 'No tires available in the database.'}
                  </p>
                </div>
              </div>
            ) : (
              // Results Found
              <div>
                {/* Results Summary */}
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h2 className="text-lg font-semibold text-green-800 mb-1">
                    Found {tires.length} tire{tires.length !== 1 ? 's' : ''}
                    {(searchSize || selectedBrands.length > 0) && ' matching your criteria'}
                  </h2>
                  <p className="text-green-700">
                    {(searchSize || selectedBrands.length > 0) 
                      ? 'Here are all available tires matching your search criteria.'
                      : 'Showing all available tires in our inventory.'}
                  </p>
                </div>

                {/* Tires Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tires.map((tire) => {
                    const stockInfo = getStockStatus(tire.stock);
                    
                    return (
                      <div key={tire.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow bg-white">
                        {/* Tire Image */}
                        <div className="aspect-square bg-gray-100 flex items-center justify-center">
                          <img 
                            src={tire.image || '/placeholder-tire.jpg'}
                            alt={`${tire.brand} ${tire.model}`}
                            className="max-w-full max-h-full object-contain p-4"
                            onError={(e) => {
                              e.target.src = '/placeholder-tire.jpg';
                            }}
                          />
                        </div>
                        
                        {/* Tire Details */}
                        <div className="p-6">
                          {/* Brand and Model */}
                          <div className="mb-3">
                            <h3 className="text-xl font-bold text-gray-900">{tire.brand}</h3>
                            <p className="text-lg text-gray-700">{tire.model}</p>
                          </div>

                          {/* Size - highlighted */}
                          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm font-medium text-blue-800 mb-1">Tire Size</p>
                            <p className="text-xl font-bold text-blue-900 font-mono">{tire.size}</p>
                          </div>

                          {/* Description */}
                          {tire.description && (
                            <div className="mb-4">
                              <p className="text-gray-600 text-sm leading-relaxed">{tire.description}</p>
                            </div>
                          )}

                          {/* Condition */}
                          <div className="mb-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getConditionColor(tire.condition)}`}>
                              {tire.condition}
                            </span>
                          </div>

                          {/* Price and Stock */}
                          <div className="mb-4">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-2xl font-bold text-gray-900">{formatPrice(tire.price)}</span>
                              <span className={`text-sm font-medium ${stockInfo.color}`}>
                                {stockInfo.text}
                              </span>
                            </div>
                          </div>

                          {/* Stock availability indicator */}
                          <div className="mb-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  tire.stock === 0 ? 'bg-red-500' : 
                                  tire.stock <= 5 ? 'bg-orange-500' : 
                                  'bg-green-500'
                                }`}
                                style={{ width: `${Math.min((tire.stock / 20) * 100, 100)}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Stock Level</p>
                          </div>

                          {/* Contact/Action button */}
                          <button 
                            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                              tire.stock > 0 
                                ? 'bg-blue-500 text-white hover:bg-blue-600' 
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                            disabled={tire.stock === 0}
                            onClick={() => {
                              if (tire.stock > 0) {
                                alert(`Contact us for a quote on ${tire.brand} ${tire.model} (${tire.size})`);
                              }
                            }}
                          >
                            {tire.stock > 0 ? 'Contact for Quote' : 'Out of Stock'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}