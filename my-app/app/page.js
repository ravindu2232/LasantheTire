'use client';

import { getTires, searchTires } from '@/actions/tires';
import { useState, useEffect } from 'react';
import SearchForm from '@/components/SearchForm';
import LoadingSpinner from '@/components/LoadingSpinner';
import ResultsSummary from '@/components/ResultsSummary';
import NoResults from '@/components/NoResults';
import TireCard from '@/components/TireCard';
import TireTableView from '@/components/TireTableView';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [searchSize, setSearchSize] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [tires, setTires] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  const [includeOutOfStock, setIncludeOutOfStock] = useState(false); // New state for stock filtering
  const [token, setToken] = useState(null); // Store token in state

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      router.push('/login'); // redirect to login if token not available
    } else {
      setToken(storedToken); // Set token in state
    }
  }, [router]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  // Available tire brands for filtering
  const availableBrands = [
    'Michelin', 'Bridgestone', 'Continental', 'Goodyear',
    'Pirelli', 'Dunlop', 'Yokohama', 'Hankook'
  ];

  // Filter tires by stock
  const filterTiresByStock = (tires) => {
    if (includeOutOfStock) {
      return tires; // Show all items
    }
    return tires.filter(tire => (tire.stock || 0) >= 1); // Show only items with stock >= 1
  };

  // Real search function using server actions
  const searchTiresData = async (size, brands) => {
    if (!token) {
      console.error('No token available');
      return;
    }

    setLoading(true);

    try {
      let result;

      if (size.trim()) {
        result = await searchTires(size.trim(), token); // Pass token
      } else {
        result = await getTires(token); // Pass token
      }

      console.log('Search result:', result); // Debug log

      let filteredTires = result.success ? result.data : [];

      // Filter by brands
      if (brands.length > 0 && filteredTires.length > 0) {
        filteredTires = filteredTires.filter(tire =>
          brands.includes(tire.brand)
        );
      }

      // Filter by stock
      filteredTires = filterTiresByStock(filteredTires);

      setTires(filteredTires);
      setSearchPerformed(true);
    } catch (error) {
      console.error('Search error:', error);
      
      // If token is invalid, redirect to login
      if (error.message?.includes('token') || error.message?.includes('unauthorized')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
        return;
      }
      
      setTires([]);
      setSearchPerformed(true);
    } finally {
      setLoading(false);
    }
  };

  // Load all tires on initial page load
  useEffect(() => {
    if (!token) return; // Wait for token to be set

    const loadInitialTires = async () => {
      setLoading(true);
      try {
        const result = await getTires(token); // Pass token
        console.log('Initial tires result:', result); // Debug log
        
        if (result.success) {
          const filtered = filterTiresByStock(result.data);
          setTires(filtered);
        } else {
          console.error('Failed to load tires:', result.message);
          
          // If authentication failed, redirect to login
          if (result.message?.includes('token') || result.message?.includes('User not found')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            router.push('/login');
            return;
          }
        }
      } catch (error) {
        console.error('Error loading initial tires:', error);
        
        // If token is invalid, redirect to login
        if (error.message?.includes('token') || error.message?.includes('unauthorized')) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          router.push('/login');
          return;
        }
      } finally {
        setLoading(false);
        setSearchPerformed(true);
      }
    };

    loadInitialTires();
  }, [token, includeOutOfStock, router]); // Re-run when token is set or stock filter changes

  const handleSearch = async (e) => {
    e.preventDefault();
    await searchTiresData(searchSize, selectedBrands);
  };

  const handleBrandChange = async (brand) => {
    const newSelectedBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter(b => b !== brand)
      : [...selectedBrands, brand];

    setSelectedBrands(newSelectedBrands);
    await searchTiresData(searchSize, newSelectedBrands);
  };

  const handleStockFilterChange = () => {
    setIncludeOutOfStock(!includeOutOfStock);
    // The useEffect will handle reloading the data
  };

  const clearFilters = async () => {
    if (!token) return;

    setSearchSize('');
    setSelectedBrands([]);

    setLoading(true);
    try {
      const result = await getTires(token); // Pass token
      if (result.success) {
        const filtered = filterTiresByStock(result.data);
        setTires(filtered);
      } else {
        console.error('Error loading all tires:', result.message);
      }
    } catch (error) {
      console.error('Error loading all tires:', error);
    } finally {
      setLoading(false);
    }
  };

  // Don't render until we have checked for token
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header with Logout Button */}
        <div className="text-center mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 relative">
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
              Logout
            </button>

            <div className="flex items-center justify-center mb-4">
              <img src="/logo.jpg" alt="Lasanther Tires Logo" className="w-16 h-16 mr-4" />
              <h1 className="text-2xl md:text-4xl font-bold text-slate-800">
                Lasanther Tire Inventory
              </h1>
            </div>
            <p className="text-slate-600 text-sm md:text-lg">
              Professional tire management system
            </p>
          </div>
        </div>

        {/* Search Form */}
        <SearchForm
          searchSize={searchSize}
          setSearchSize={setSearchSize}
          selectedBrands={selectedBrands}
          availableBrands={availableBrands}
          loading={loading}
          onSearch={handleSearch}
          onBrandChange={handleBrandChange}
          onClearFilters={clearFilters}
        />

        {/* Stock Filter */}
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">Stock Options</h3>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOutOfStock}
                    onChange={handleStockFilterChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Include out-of-stock items
                  </span>
                </label>
                <div className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                  {includeOutOfStock ? 'Showing all items' : 'Showing items with stock ≥ 1'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View Mode Toggle */}
        {!loading && searchPerformed && tires.length > 0 && (
          <div className="mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-800">View Options</h3>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('table')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      viewMode === 'table'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 6h18m-9 8h9M3 14h9"></path>
                    </svg>
                    Table View
                  </button>
                  <button
                    onClick={() => setViewMode('card')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      viewMode === 'card'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zm-10 10a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                    </svg>
                    Card View
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Results */}
        {!loading && searchPerformed && (
          <div>
            {tires.length === 0 ? (
              <NoResults hasFilters={searchSize || selectedBrands.length > 0 || !includeOutOfStock} />
            ) : (
              <div>
                <ResultsSummary
                  count={tires.length}
                  hasFilters={searchSize || selectedBrands.length > 0 || !includeOutOfStock}
                />

                {/* Conditional Rendering based on view mode */}
                {viewMode === 'table' ? (
                  <div className="mt-6">
                    <TireTableView tires={tires} />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-6">
                    {tires.map((tire) => (
                      <TireCard key={tire._id || tire.id} tire={tire} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}