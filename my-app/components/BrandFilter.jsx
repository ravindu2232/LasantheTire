export default function BrandFilter({ availableBrands, selectedBrands, onBrandChange }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-slate-700 mb-3">
        {/* Filter by Brand */}
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {availableBrands.map((brand) => {
          const isSelected = selectedBrands.includes(brand);
          return (
            <label 
              key={brand} 
              className={`flex items-center justify-between cursor-pointer p-4 rounded-xl border-2 transition-all duration-200 select-none ${
                isSelected 
                  ? 'bg-blue-50 border-blue-500 shadow-md transform scale-105' 
                  : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`relative flex items-center justify-center w-6 h-6 rounded-lg border-2 transition-all ${
                  isSelected 
                    ? 'bg-blue-500 border-blue-500' 
                    : 'bg-white border-slate-300'
                }`}>
                  {isSelected && (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
                <span className={`font-medium transition-colors ${
                  isSelected ? 'text-blue-900' : 'text-slate-700'
                }`}>
                  {brand}
                </span>
              </div>
              
              {/* Hidden native checkbox for accessibility */}
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onBrandChange(brand)}
                className="sr-only"
                aria-label={`Filter by ${brand}`}
              />
              
              {/* Selection indicator */}
              {isSelected && (
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                </div>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}