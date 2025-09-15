import BrandFilter from "./BrandFilter";

export default function SearchForm({
  searchSize,
  setSearchSize,
  selectedBrands,
  availableBrands,
  loading,
  onSearch,
  onBrandChange,
  onClearFilters,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-6 mb-6">
      <form onSubmit={onSearch}>
        {/* Tire Size Search */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Search by Tire Size
          </label>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              value={searchSize}
              onChange={(e) => setSearchSize(e.target.value)}
              placeholder="e.g., 195/65/15, 205/55/16"
              className="w-full px-4 py-3 border border-slate-300 rounded-xl text-base 
             placeholder-black 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Searching...
                </span>
              ) : (
                "Search Tires"
              )}
            </button>
          </div>
          <p className="text-xs text-black mt-2">
            Enter tire size: Width/Aspect Ratio + Construction + Rim Diameter
          </p>
        </div>

        {/* Brand Filter */}
        <BrandFilter
          availableBrands={availableBrands}
          selectedBrands={selectedBrands}
          onBrandChange={onBrandChange}
        />

        {/* Clear Filters Button */}
        {(searchSize || selectedBrands.length > 0) && (
          <div className="flex justify-center pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClearFilters}
              className="text-slate-600 hover:text-slate-800 text-sm font-medium transition-colors flex items-center"
            >
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
              Clear all filters
            </button>
          </div>
        )}
      </form>

      {/* Active Filters Display */}
      {(searchSize || selectedBrands.length > 0) && (
        <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-blue-800 font-semibold mb-3 text-sm">
            Active Filters:
          </p>
          <div className="flex flex-wrap gap-2">
            {searchSize && (
              <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                <svg
                  className="w-3 h-3 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" strokeWidth="2" />
                </svg>
                Size: {searchSize}
              </span>
            )}
            {selectedBrands.map((brand) => (
              <span
                key={brand}
                className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium"
              >
                <svg
                  className="w-3 h-3 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4"
                  ></path>
                </svg>
                {brand}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
