export default function ResultsSummary({ count, hasFilters }) {
  return (
    <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
      <div className="flex items-center">
        <div className="bg-emerald-100 rounded-full p-2 mr-3">
          <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4"></path>
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-bold text-emerald-800">
            Found {count.toLocaleString()} tire{count !== 1 ? 's' : ''}
            {hasFilters && ' matching your criteria'}
          </h2>
          <p className="text-emerald-700 text-sm">
            {hasFilters 
              ? 'Results filtered by your search criteria' 
              : 'Showing complete tire inventory'}
          </p>
        </div>
      </div>
    </div>
  );
}