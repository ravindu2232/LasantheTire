export default function NoResults({ hasFilters }) {
  return (
    <div className="text-center py-16">
      <div className="max-w-md mx-auto">
        <div className="bg-slate-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" strokeWidth="2"></circle>
            <path d="m21 21-4.35-4.35" strokeWidth="2"></path>
          </svg>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3">No tires found</h3>
        
        {hasFilters ? (
          <div className="space-y-3">
            <p className="text-slate-600">
              No tires match your current search criteria.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-blue-800 font-medium mb-2">Try adjusting your search:</p>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Check the tire size format (e.g., 195/65R15)</li>
                <li>• Try selecting different brands</li>
                <li>• Clear filters to see all available tires</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-slate-600">
              No tires are currently available in the inventory.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-amber-800 text-sm">
                Please check back later or contact us for special orders.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}