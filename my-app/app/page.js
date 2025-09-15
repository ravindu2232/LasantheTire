"use client";

import { getTires, searchTires } from "@/actions/tires";
import { useState, useEffect } from "react";
import SearchForm from "@/components/SearchForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import ResultsSummary from "@/components/ResultsSummary";
import NoResults from "@/components/NoResults";
import TireTableView from "@/components/TireTableView";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [searchSize, setSearchSize] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [tires, setTires] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [viewMode, setViewMode] = useState("auto"); // 'table' or 'auto'
  const [includeOutOfStock, setIncludeOutOfStock] = useState(false);
  const [token, setToken] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth < 1024);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const getActualViewMode = () => (viewMode === "auto" ? "table" : viewMode);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    if (!storedToken) router.push("/login");
    else {
      setToken(storedToken);
      setUserRole(storedRole);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  const goToAdminPanel = () => {
    router.push("/admin/dashboard");
  };

  // HIDDEN: Available brands (keeping for future use)
  // const availableBrands = [
  //   "Michelin",
  //   "Bridgestone",
  //   "Continental",
  //   "Goodyear",
  //   "Pirelli",
  //   "Dunlop",
  //   "Yokohama",
  //   "Hankook",
  // ];

  const filterTiresByStock = (tires) =>
    includeOutOfStock ? tires : tires.filter((t) => (t.stock || 0) >= 1);

  const searchTiresData = async (size, brands) => {
    if (!token) return;
    setLoading(true);
    try {
      let result = size.trim() ? await searchTires(size.trim(), token) : await getTires(token);
      let filteredTires = result.success ? result.data : [];
      
      // HIDDEN: Brand filtering (keeping for future use)
      // if (brands.length) filteredTires = filteredTires.filter((t) => brands.includes(t.brand));
      
      filteredTires = filterTiresByStock(filteredTires);
      setTires(filteredTires);
      setSearchPerformed(true);
    } catch (error) {
      console.error("Search error:", error);
      if (error.message?.includes("token") || error.message?.includes("unauthorized")) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        router.push("/login");
        return;
      }
      setTires([]);
      setSearchPerformed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    const loadInitialTires = async () => {
      setLoading(true);
      try {
        const result = await getTires(token);
        if (result.success) setTires(filterTiresByStock(result.data));
        else if (result.message?.includes("token") || result.message?.includes("User not found")) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          router.push("/login");
        }
      } catch (error) {
        console.error("Error loading initial tires:", error);
        if (error.message?.includes("token") || error.message?.includes("unauthorized")) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          router.push("/login");
        }
      } finally {
        setLoading(false);
        setSearchPerformed(true);
      }
    };
    loadInitialTires();
  }, [token, includeOutOfStock, router]);

  const handleSearch = async (e) => {
    e.preventDefault();
    // HIDDEN: Pass empty array instead of selectedBrands
    await searchTiresData(searchSize, []);
  };

  // HIDDEN: Brand change handler (keeping for future use)
  // const handleBrandChange = async (brand) => {
  //   const newSelectedBrands = selectedBrands.includes(brand)
  //     ? selectedBrands.filter((b) => b !== brand)
  //     : [...selectedBrands, brand];
  //   setSelectedBrands(newSelectedBrands);
  //   await searchTiresData(searchSize, newSelectedBrands);
  // };

  const handleStockFilterChange = () => setIncludeOutOfStock(!includeOutOfStock);

  const clearFilters = async () => {
    if (!token) return;
    setSearchSize("");
    // HIDDEN: Clear selected brands (keeping for future use)
    // setSelectedBrands([]);
    setLoading(true);
    try {
      const result = await getTires(token);
      if (result.success) setTires(filterTiresByStock(result.data));
    } catch (error) {
      console.error("Error loading all tires:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const actualViewMode = getActualViewMode();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Action Buttons - Top Position */}
        <div className="flex justify-end mb-4">
          <div className="flex flex-col sm:flex-row gap-2">
            {/* Admin Panel Button (only for admin users) */}
            {userRole === 'admin' && (
              <button
                onClick={goToAdminPanel}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 flex items-center gap-2 shadow-md"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="hidden sm:inline">Admin Panel</span>
                <span className="sm:hidden">Admin</span>
              </button>
            )}
            
            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 flex items-center gap-2 shadow-md"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Logout</span>
              <span className="sm:hidden">Exit</span>
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            {/* Header Content */}
            <div className="flex items-center justify-center mb-4">
              <img src="/logo.jpg" alt="Lasanther Tires Logo" className="w-16 h-16 mr-4" />
              <h1 className="text-2xl md:text-4xl font-bold text-slate-800">Lasanther Tire Inventory</h1>
            </div>
            <p className="text-slate-600 text-sm md:text-lg">Professional tire management system</p>
            
            {/* User Role Badge */}
            {userRole && (
              <div className="mt-4 flex justify-center">
                <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                  userRole === 'admin' 
                    ? 'bg-purple-100 text-purple-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {userRole === 'admin' ? 'Administrator' : 'Employee'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Search Form - HIDDEN: Brand filtering disabled with empty arrays */}
        <SearchForm
          searchSize={searchSize}
          setSearchSize={setSearchSize}
          // HIDDEN: Brand filtering disabled (keeping for future use)
          selectedBrands={[]} // Empty array to prevent errors
          availableBrands={[]} // Empty array to hide brand options
          onBrandChange={() => {}} // Empty function to prevent errors
          loading={loading}
          onSearch={handleSearch}
          onClearFilters={clearFilters}
        />

        {/* Stock Filter */}
        <div className="mb-6 px-2">
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-800">Stock Options</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={includeOutOfStock}
                      onChange={handleStockFilterChange}
                      className="sr-only"
                    />
                    <div
                      className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                        includeOutOfStock ? "bg-blue-500" : "bg-gray-300"
                      }`}
                    ></div>
                    <div
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-300 ${
                        includeOutOfStock ? "translate-x-6" : "translate-x-0"
                      }`}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-slate-700">Include out-of-stock items</span>
                </label>
                <div className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full text-center">
                  {includeOutOfStock ? "Showing all items" : "Showing items with stock ≥ 1"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Results */}
        {!loading && searchPerformed && (
          <div>
            {tires.length === 0 ? (
              // HIDDEN: Remove selectedBrands.length from hasFilters check
              <NoResults hasFilters={searchSize || !includeOutOfStock} />
            ) : (
              <div>
                <ResultsSummary
                  count={tires.length}
                  // HIDDEN: Remove selectedBrands.length from hasFilters check
                  hasFilters={searchSize || !includeOutOfStock}
                />

                {/* Only Table View */}
                <div className="mt-6">
                  <TireTableView tires={tires} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}