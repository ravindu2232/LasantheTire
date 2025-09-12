// app/tires/[id]/page.jsx

import { getTireById } from "@/actions/tires";
import TireActionButtons from "./TireActionButtons";


export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { id } = await params; // Await params
  const tire = await getTireById(id);

  return {
    title: tire?.data?.brand && tire?.data?.model
      ? `TireShop | ${tire.data.brand} ${tire.data.model}`
      : "TireShop | Tire Details",
    description:
      tire?.data?.description ??
      "Find quality tires with detailed specifications and pricing",
  };
}

export default async function TireDetailsPage({ params }) {
  const { id } = await params; // Await params
  const tire = await getTireById(id);

  if (!tire || !tire.data) {
    return (
      <main className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <h1 className="text-2xl text-red-600 font-semibold">Tire Not Found</h1>
      </main>
    );
  }

  const {
    brand,
    model,
    size,
    condition,
    price,
    stock,
    description,
    loadIndex,
    speedRating,
    sidewallType,
    treadPattern,
    manufacturer,
    warranty,
    vehicleType,
    season,
    fuelEfficiency,
    wetGrip,
    noiseLevel,
    createdAt,
    updatedAt,
  } = tire.data;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'LKR'
    }).format(price);
  };

  const getConditionColor = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'new': return 'text-emerald-600 bg-emerald-100 border-emerald-300';
      case 'used': return 'text-amber-600 bg-amber-100 border-amber-300';
      case 'refurbished': return 'text-blue-600 bg-blue-100 border-blue-300';
      default: return 'text-slate-600 bg-slate-100 border-slate-300';
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { text: 'Out of Stock', color: 'text-red-600' };
    if (stock <= 5) return { text: `Only ${stock} left`, color: 'text-amber-600' };
    return { text: `${stock} available`, color: 'text-emerald-600' };
  };

  const stockInfo = getStockStatus(stock);

  return (
    <main className="bg-gray-50 min-h-screen pb-12">
      {/* Hero Section */}
      <div
        className="w-full h-80 bg-cover bg-center relative"
        style={{
          backgroundImage: `url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-FRdgL8ep_0Tbojai3E_5wmKvHdTBqbuHAA&s)`,
        }}
      >
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold">
              {brand} {model}
            </h1>
            <p className="text-xl mt-2 font-mono">{size}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 mt-10">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Tire Image */}
          <div className="flex justify-center">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-FRdgL8ep_0Tbojai3E_5wmKvHdTBqbuHAA&s"
                alt={`${brand} ${model} Tire`}
                className="w-full h-auto object-cover rounded-lg"
              />
              
              {/* Price and Stock Status */}
              <div className="mt-6 space-y-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{formatPrice(price)}</p>
                  <p className="text-sm text-gray-500">per tire</p>
                </div>
                
                <div className="text-center">
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getConditionColor(condition)} border`}>
                    {condition}
                  </span>
                </div>
                
                <div className="text-center">
                  <p className={`text-sm font-semibold ${stockInfo.color}`}>
                    {stockInfo.text}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-4 text-gray-800">
            <h2 className="text-3xl font-semibold">{brand} {model}</h2>
            
            <div className="grid grid-cols-1 gap-3">
              <p><strong>Size:</strong> {size}</p>
              <p><strong>Brand:</strong> {brand}</p>
              <p><strong>Model:</strong> {model}</p>
              <p><strong>Condition:</strong> {condition}</p>
              <p><strong>Stock Available:</strong> {stock}</p>
              {loadIndex && <p><strong>Load Index:</strong> {loadIndex}</p>}
              {speedRating && <p><strong>Speed Rating:</strong> {speedRating}</p>}
              {sidewallType && <p><strong>Sidewall Type:</strong> {sidewallType}</p>}
              {treadPattern && <p><strong>Tread Pattern:</strong> {treadPattern}</p>}
              {manufacturer && <p><strong>Manufacturer:</strong> {manufacturer}</p>}
              {warranty && <p><strong>Warranty:</strong> {warranty}</p>}
              {vehicleType && <p><strong>Vehicle Type:</strong> {vehicleType}</p>}
              {season && <p><strong>Season:</strong> {season}</p>}
              {fuelEfficiency && <p><strong>Fuel Efficiency:</strong> {fuelEfficiency}</p>}
              {wetGrip && <p><strong>Wet Grip:</strong> {wetGrip}</p>}
              {noiseLevel && <p><strong>Noise Level:</strong> {noiseLevel} dB</p>}
              <p><strong>Listed Date:</strong> {new Date(createdAt).toLocaleDateString()}</p>
              <p><strong>Last Updated:</strong> {new Date(updatedAt).toLocaleDateString()}</p>
            </div>

            {description && (
              <div>
                <h3 className="text-xl font-semibold mt-6">Description</h3>
                <p className="text-justify mt-2 text-gray-600">{description}</p>
              </div>
            )}

            {/* Action Buttons - Client Component */}
            <TireActionButtons 
              tire={{ brand, model, size, stock }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}