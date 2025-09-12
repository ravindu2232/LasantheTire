import Link from 'next/link';

export default function TireCard({ tire }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'LKR'
    }).format(price);
  };

  const getConditionColor = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'new': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'used': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'refurbished': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { text: 'Out of Stock', color: 'text-red-600', bgColor: 'bg-red-50' };
    if (stock <= 5) return { text: `Only ${stock} left`, color: 'text-amber-600', bgColor: 'bg-amber-50' };
    return { text: `${stock} available`, color: 'text-emerald-600', bgColor: 'bg-emerald-50' };
  };

  const stockInfo = getStockStatus(tire.stock);

  const handleContact = () => {
    if (tire.stock > 0) {
      alert(`Contact us for a quote on ${tire.brand} ${tire.model} (${tire.size})`);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:border-blue-200">
      {/* Tire Image */}
      <div className="relative h-48 bg-gradient-to-br from-slate-50 to-slate-100">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-FRdgL8ep_0Tbojai3E_5wmKvHdTBqbuHAA&s"
          alt={`${tire.brand} ${tire.model}`}
          className="w-full h-full object-cover"
        />
        {/* Condition Badge on Image */}
        <div className="absolute top-3 right-3">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${getConditionColor(tire.condition)}`}>
            {tire.condition}
          </span>
        </div>
      </div>

      {/* Header with Brand and Model */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-slate-900 truncate">{tire.brand}</h3>
        </div>
        <p className="text-slate-600 font-medium truncate">{tire.model}</p>
      </div>
      
      {/* Main Content */}
      <div className="p-4">
        {/* Size - Prominent Display */}
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-xs font-semibold text-blue-800 mb-1 uppercase tracking-wide">Size</p>
          <p className="text-xl font-bold text-blue-900 font-mono">{tire.size}</p>
        </div>

        {/* Description */}
        {tire.description && (
          <div className="mb-4">
            <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
              {tire.description}
            </p>
          </div>
        )}

        {/* Stock Status */}
        <div className={`mb-4 p-3 rounded-xl border ${stockInfo.bgColor} border-current border-opacity-20`}>
          <div className="flex items-center justify-between">
            <span className={`text-sm font-semibold ${stockInfo.color}`}>
              {stockInfo.text}
            </span>
            <div className="flex items-center">
              <div className="w-16 bg-slate-200 rounded-full h-1.5 mr-2">
                <div 
                  className={`h-1.5 rounded-full transition-all ${
                    tire.stock === 0 ? 'bg-red-500' : 
                    tire.stock <= 5 ? 'bg-amber-500' : 
                    'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min((tire.stock / 20) * 100, 100)}%` }}
                ></div>
              </div>
              <span className="text-xs text-slate-500">{tire.stock}</span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-slate-900">{formatPrice(tire.price)}</span>
            <span className="text-sm text-slate-500">per tire</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* More Details Button */}
          <Link href={`/tires/${tire.id}`}>
            <button className="w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300 hover:border-slate-400">
              <span className="flex items-center justify-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                More Details
              </span>
            </button>
          </Link>

          
        </div>
      </div>
    </div>
  );
}