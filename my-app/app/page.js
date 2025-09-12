'use client';

import { getTires, searchTires } from '@/actions/tires';
import { useState, useEffect } from 'react';
import SearchForm from '@/components/SearchForm';
import LoadingSpinner from '@/components/LoadingSpinner';
import ResultsSummary from '@/components/ResultsSummary';
import NoResults from '@/components/NoResults';
import TireCard from '@/components/TireCard';
import TireTableView from '@/components/TireTableView';

export default function Home() {
  const [searchSize, setSearchSize] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [tires, setTires] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'

  // Available tire brands for filtering
  const availableBrands = [
    'Michelin', 'Bridgestone', 'Continental', 'Goodyear', 
    'Pirelli', 'Dunlop', 'Yokohama', 'Hankook'
  ];

  // Real search function using server actions
  const searchTiresData = async (size, brands) => {
    setLoading(true);
    
    try {
      let result;
      
      if (size.trim()) {
        result = await searchTires(size.trim());
      } else {
        result = await getTires();
      }
      
      let filteredTires = result.success ? result.data : [];
      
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
    searchTiresData(searchSize, newSelectedBrands);
  };

  const clearFilters = async () => {
    setSearchSize('');
    setSelectedBrands([]);
    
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <div className="flex items-center justify-center mb-4">
              <img src='logo.jpg' alt='Lasanther Tires Logo' className='w-16 h-16 mr-4' />
              <h1 className="text-2xl md:text-4xl font-bold text-slate-800">
                Lasanther Tire Inventory
              </h1>
            </div>
            <p className="text-slate-600 text-sm md:text-lg">Professional tire management system</p>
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
              <NoResults 
                hasFilters={searchSize || selectedBrands.length > 0}
              />
            ) : (
              <div>
                <ResultsSummary 
                  count={tires.length}
                  hasFilters={searchSize || selectedBrands.length > 0}
                />

                {/* Conditional Rendering based on view mode */}
                {viewMode === 'table' ? (
                  <div className="mt-6">
                    <TireTableView tires={tires} />
                  </div>
                ) : (
                  /* Card Grid View */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-6">
                    {tires.map((tire) => (
                      <TireCard key={tire.id} tire={tire} />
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