"use client";

import { getTires, searchTires } from "@/actions/tires";
import { useState, useEffect } from "react";
import SearchForm from "@/components/SearchForm";
import LoadingSpinner from "@/components/LoadingSpinner";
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
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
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

  const filterTiresByStock = (tires) =>
    includeOutOfStock ? tires : tires.filter((t) => (t.stock || 0) >= 1);

  const searchTiresData = async (size, brands) => {
    if (!token) return;
    setLoading(true);
    try {
      let result = size.trim()
        ? await searchTires(size.trim(), token)
        : await getTires(token);
      let filteredTires = result.success ? result.data : [];

      filteredTires = filterTiresByStock(filteredTires);
      setTires(filteredTires);
      setSearchPerformed(true);
    } catch (error) {
      console.error("Search error:", error);
      if (
        error.message?.includes("token") ||
        error.message?.includes("unauthorized")
      ) {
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
        else if (
          result.message?.includes("token") ||
          result.message?.includes("User not found")
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          router.push("/login");
        }
      } catch (error) {
        console.error("Error loading initial tires:", error);
        if (
          error.message?.includes("token") ||
          error.message?.includes("unauthorized")
        ) {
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
    await searchTiresData(searchSize, []);
  };

  const handleStockFilterChange = () =>
    setIncludeOutOfStock(!includeOutOfStock);

  // Auto-clear function - loads all tires
  const handleClearSearch = async () => {
    if (!token) return;
    setSearchSize("");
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
            {userRole === "admin" && (
              <button
                onClick={goToAdminPanel}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 flex items-center gap-2 shadow-md"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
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
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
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
              <img
                src="/logo.jpg"
                alt="Lasanther Tires Logo"
                className="w-16 h-16 mr-4"
              />
              <h1 className="text-2xl md:text-4xl font-bold text-slate-800">
                Lasanther Tire Inventory
              </h1>
            </div>
            <p className="text-slate-600 text-sm md:text-lg">
              Professional tire management system
            </p>

            {/* User Role Badge */}
            {userRole && (
              <div className="mt-4 flex justify-center">
                <span
                  className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                    userRole === "admin"
                      ? "bg-purple-100 text-purple-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {userRole === "admin" ? "Administrator" : "Employee"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Search Form with Integrated Stock Filter */}
        <div className="mb-6 px-2">
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-4 md:p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Search Input Row */}
              {/* Search Input Row */}
              <div className="flex flex-col gap-4">
                <div className="w-full">
                  <input
                    type="text"
                    placeholder="Search by tire size (e.g., 205/55/16, 225/60/17)"
                    value={searchSize}
                    onChange={(e) => setSearchSize(e.target.value)}
                    className="w-full px-4 py-4 text-base border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 placeholder-slate-500 transition-all duration-200"
                  />
                </div>
                <div className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-4 sm:px-6 sm:py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 text-base sm:text-sm min-h-[56px] sm:min-h-[auto]"
                  >
                    {loading ? (
                      <div className="animate-spin w-5 h-5 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                      <svg
                        className="w-5 h-5 sm:w-4 sm:h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        ></path>
                      </svg>
                    )}
                    <span className="font-semibold">
                      {loading ? "Searching..." : "Search Tires"}
                    </span>
                  </button>
                </div>
              </div>
              {/* Stock Filter Row - Integrated */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-3">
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
                    <span className="text-sm font-medium text-slate-700">
                      Include out-of-stock items
                    </span>
                  </label>
                </div>

                <div className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full text-center">
                  {includeOutOfStock
                    ? "Showing all items"
                    : "Showing items with stock ≥ 1"}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Results */}
        {!loading && searchPerformed && (
          <div>
            {tires.length === 0 ? (
              <NoResults hasFilters={searchSize || !includeOutOfStock} />
            ) : (
              <div className="mt-6">
                <TireTableView tires={tires} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
